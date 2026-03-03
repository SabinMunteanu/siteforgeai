import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { generateWebsite, addWatermark } from '@/lib/ai';
import { TIER_LIMITS, type User } from '@/types';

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

    // Get user data
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (userError || !userData) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const userProfile = userData as User;

    // Check subscription status
    if (userProfile.subscription_status !== 'active' && userProfile.subscription_status !== 'trialing') {
      return NextResponse.json(
        { error: 'Subscription inactive. Please reactivate your subscription.' },
        { status: 403 }
      );
    }

    // Check usage limits
    const limit = TIER_LIMITS[userProfile.subscription_tier];
    if (userProfile.generations_used_this_month >= limit) {
      return NextResponse.json(
        { 
          error: `Monthly limit reached. You've used all ${limit} generations for this month.`,
          remainingGenerations: 0,
        },
        { status: 429 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { prompt, businessName, businessType, primaryColor } = body;

    if (!prompt || typeof prompt !== 'string' || prompt.trim().length < 10) {
      return NextResponse.json(
        { error: 'Please provide a more detailed description (at least 10 characters)' },
        { status: 400 }
      );
    }

    // Generate the website
    let html = await generateWebsite({
      prompt: prompt.trim(),
      businessName,
      businessType,
      primaryColor,
    });

    // Add watermark for FREE tier
    if (userProfile.subscription_tier === 'FREE') {
      html = addWatermark(html);
    }

    // Save generation to database
    const { data: generation, error: genError } = await supabase
      .from('generations')
      .insert({
        user_id: user.id,
        prompt: prompt.trim(),
        generated_html: html,
      })
      .select()
      .single();

    if (genError) {
      console.error('Failed to save generation:', genError);
      // Still return the HTML even if saving fails
    }

    // Increment usage counter
    await supabase
      .from('users')
      .update({
        generations_used_this_month: userProfile.generations_used_this_month + 1,
      })
      .eq('id', user.id);

    const remainingGenerations = limit - userProfile.generations_used_this_month - 1;

    return NextResponse.json({
      success: true,
      html,
      generationId: generation?.id,
      remainingGenerations,
    });
  } catch (error) {
    console.error('Generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate website. Please try again.' },
      { status: 500 }
    );
  }
}
