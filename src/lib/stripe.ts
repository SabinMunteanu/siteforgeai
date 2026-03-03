import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
  typescript: true,
});

export const STRIPE_PRICES = {
  PRO: process.env.STRIPE_PRO_PRICE_ID!,
  AGENCY: process.env.STRIPE_AGENCY_PRICE_ID!,
};

export async function createCheckoutSession({
  customerId,
  priceId,
  userId,
  userEmail,
}: {
  customerId?: string;
  priceId: string;
  userId: string;
  userEmail: string;
}) {
  const session = await stripe.checkout.sessions.create({
    customer: customerId || undefined,
    customer_email: customerId ? undefined : userEmail,
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
    metadata: {
      userId,
    },
    subscription_data: {
      metadata: {
        userId,
      },
    },
  });

  return session;
}

export async function createCustomerPortalSession(customerId: string) {
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
  });

  return session;
}

export function getTierFromPriceId(priceId: string): 'PRO' | 'AGENCY' | 'FREE' {
  if (priceId === STRIPE_PRICES.PRO) return 'PRO';
  if (priceId === STRIPE_PRICES.AGENCY) return 'AGENCY';
  return 'FREE';
}
