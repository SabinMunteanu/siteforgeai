import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createCheckoutSession, STRIPE_PRICES } from '@/lib/stripe';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { priceId, tier } = await request.json();

    // Validate tier
    if (!['PRO', 'AGENCY'].includes(tier)) {
      return NextResponse.json(
        { error: 'Invalid tier' },
        { status: 400 }
      );
    }

    // Get the correct price ID
    const stripePriceId = priceId || STRIPE_PRICES[tier as 'PRO' | 'AGENCY'];

    if (!stripePriceId) {
      return NextResponse.json(
        { error: 'Price not configured' },
        { status: 400 }
      );
    }

    // Get user's Stripe customer ID if exists
    const { data: userData } = await supabase
      .from('users')
      .select('stripe_customer_id')
      .eq('id', user.id)
      .single();

    const session = await createCheckoutSession({
      customerId: userData?.stripe_customer_id || undefined,
      priceId: stripePriceId,
      userId: user.id,
      userEmail: user.email!,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
