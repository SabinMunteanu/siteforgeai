import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import Stripe from 'stripe';
import { stripe, getTierFromPriceId } from '@/lib/stripe';
import { createServiceClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get('stripe-signature');

  if (!signature) {
    return NextResponse.json(
      { error: 'Missing stripe-signature header' },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json(
      { error: 'Invalid signature' },
      { status: 400 }
    );
  }

  const supabase = await createServiceClient();

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        const customerId = session.customer as string;
        const subscriptionId = session.subscription as string;

        if (!userId) {
          console.error('No userId in session metadata');
          break;
        }

        // Get subscription details
        const subscription = await stripe.subscriptions.retrieve(subscriptionId);
        const priceId = subscription.items.data[0]?.price.id;
        const tier = getTierFromPriceId(priceId);

        // Update user with Stripe customer ID and subscription info
        await supabase
          .from('users')
          .update({
            stripe_customer_id: customerId,
            subscription_status: 'active',
            subscription_tier: tier,
            current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
            generations_used_this_month: 0, // Reset on new subscription
          })
          .eq('id', userId);

        console.log(`User ${userId} subscribed to ${tier}`);
        break;
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = invoice.customer as string;
        const subscriptionId = invoice.subscription as string;

        if (!subscriptionId) break;

        // Get subscription to check the price
        const subscription = await stripe.subscriptions.retrieve(subscriptionId);
        const priceId = subscription.items.data[0]?.price.id;
        const tier = getTierFromPriceId(priceId);

        // Find user by Stripe customer ID and update
        const { data: user } = await supabase
          .from('users')
          .select('id')
          .eq('stripe_customer_id', customerId)
          .single();

        if (user) {
          await supabase
            .from('users')
            .update({
              subscription_status: 'active',
              subscription_tier: tier,
              current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
              generations_used_this_month: 0, // Reset usage on invoice payment
            })
            .eq('id', user.id);

          console.log(`Invoice paid for user ${user.id}, usage reset`);
        }
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;
        const priceId = subscription.items.data[0]?.price.id;
        const tier = getTierFromPriceId(priceId);

        // Map Stripe status to our status
        let status: 'active' | 'canceled' | 'past_due' | 'trialing' | 'inactive' = 'inactive';
        switch (subscription.status) {
          case 'active':
            status = 'active';
            break;
          case 'past_due':
            status = 'past_due';
            break;
          case 'canceled':
            status = 'canceled';
            break;
          case 'trialing':
            status = 'trialing';
            break;
          default:
            status = 'inactive';
        }

        // Find user and update subscription
        const { data: user } = await supabase
          .from('users')
          .select('id')
          .eq('stripe_customer_id', customerId)
          .single();

        if (user) {
          await supabase
            .from('users')
            .update({
              subscription_status: status,
              subscription_tier: subscription.status === 'canceled' ? 'FREE' : tier,
              current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
            })
            .eq('id', user.id);

          console.log(`Subscription updated for user ${user.id}: ${status} - ${tier}`);
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        // Find user and downgrade to free
        const { data: user } = await supabase
          .from('users')
          .select('id')
          .eq('stripe_customer_id', customerId)
          .single();

        if (user) {
          await supabase
            .from('users')
            .update({
              subscription_status: 'canceled',
              subscription_tier: 'FREE',
              current_period_end: null,
            })
            .eq('id', user.id);

          console.log(`Subscription deleted for user ${user.id}, downgraded to FREE`);
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook handler error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}
