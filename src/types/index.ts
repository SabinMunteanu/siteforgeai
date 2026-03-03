export type SubscriptionTier = 'FREE' | 'PRO' | 'AGENCY';
export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing' | 'inactive';

export interface User {
  id: string;
  email: string;
  stripe_customer_id: string | null;
  subscription_status: SubscriptionStatus;
  subscription_tier: SubscriptionTier;
  generations_used_this_month: number;
  current_period_end: string | null;
  created_at: string;
}

export interface Generation {
  id: string;
  user_id: string;
  prompt: string;
  generated_html: string;
  created_at: string;
}

export interface TierLimits {
  FREE: number;
  PRO: number;
  AGENCY: number;
}

export const TIER_LIMITS: TierLimits = {
  FREE: 2,
  PRO: 50,
  AGENCY: 200,
};

export interface PricingTier {
  name: string;
  price: string;
  priceId: string | null;
  description: string;
  features: string[];
  limitations?: string[];
  highlighted?: boolean;
  buttonText: string;
}

export interface GenerationRequest {
  prompt: string;
  businessType?: string;
  businessName?: string;
  primaryColor?: string;
}

export interface GenerationResponse {
  success: boolean;
  html?: string;
  generationId?: string;
  error?: string;
  remainingGenerations?: number;
}
