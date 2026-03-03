import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/dashboard';

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    
    if (!error && data.user) {
      // Check if user exists in our users table
      const { data: existingUser } = await supabase
        .from('users')
        .select('id')
        .eq('id', data.user.id)
        .single();

      // If user doesn't exist, create them
      if (!existingUser) {
        await supabase.from('users').insert({
          id: data.user.id,
          email: data.user.email,
          subscription_tier: 'FREE',
          subscription_status: 'active',
          generations_used_this_month: 0,
        });
      }

      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // Return error if code exchange fails
  return NextResponse.redirect(`${origin}/login?error=auth_callback_error`);
}
