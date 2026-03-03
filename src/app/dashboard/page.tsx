'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { User, Generation, TIER_LIMITS } from '@/types';
import UsageStats from '@/components/dashboard/UsageStats';
import GenerationForm from '@/components/dashboard/GenerationForm';
import PreviewFrame from '@/components/dashboard/PreviewFrame';
import GenerationHistory from '@/components/dashboard/GenerationHistory';

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [generatedHtml, setGeneratedHtml] = useState<string | null>(null);
  const [currentGenerationId, setCurrentGenerationId] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generations, setGenerations] = useState<Generation[]>([]);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    fetchUserData();
    fetchGenerations();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/user');
      if (!response.ok) {
        if (response.status === 401) {
          router.push('/login');
          return;
        }
        throw new Error('Failed to fetch user');
      }
      const data = await response.json();
      setUser(data.user);
    } catch (error) {
      console.error('Failed to fetch user:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchGenerations = async () => {
    try {
      const response = await fetch('/api/generations?limit=10');
      if (response.ok) {
        const data = await response.json();
        setGenerations(data.generations);
      }
    } catch (error) {
      console.error('Failed to fetch generations:', error);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  const handleGenerate = async (prompt: string, options?: {
    businessName?: string;
    businessType?: string;
    primaryColor?: string;
  }) => {
    setIsGenerating(true);
    setGeneratedHtml(null);
    setCurrentGenerationId(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, ...options }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Generation failed');
      }

      setGeneratedHtml(data.html);
      setCurrentGenerationId(data.generationId);
      
      // Update user data to reflect new usage
      if (user && data.remainingGenerations !== undefined) {
        setUser({
          ...user,
          generations_used_this_month: TIER_LIMITS[user.subscription_tier] - data.remainingGenerations,
        });
      }

      // Refresh generations list
      fetchGenerations();
    } catch (error) {
      console.error('Generation error:', error);
      alert(error instanceof Error ? error.message : 'Generation failed');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectGeneration = async (generationId: string) => {
    try {
      const response = await fetch(`/api/generations/${generationId}`);
      if (response.ok) {
        const data = await response.json();
        setGeneratedHtml(data.generation.generated_html);
        setCurrentGenerationId(generationId);
      }
    } catch (error) {
      console.error('Failed to load generation:', error);
    }
  };

  const handleUpgrade = async (tier: 'PRO' | 'AGENCY') => {
    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier }),
      });

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to start checkout');
    }
  };

  const handleManageSubscription = async () => {
    try {
      const response = await fetch('/api/stripe/portal', {
        method: 'POST',
      });

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Portal error:', error);
      alert('Failed to open billing portal');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-600 to-purple-600">
                <svg
                  className="h-4 w-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold text-gray-900">
                SiteForge <span className="gradient-text">AI</span>
              </span>
            </Link>

            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user.email}</span>
              <button
                onClick={handleLogout}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Log out
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Usage Stats */}
        <UsageStats
          user={user}
          onUpgrade={handleUpgrade}
          onManageSubscription={handleManageSubscription}
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Left Column - Form & History */}
          <div className="lg:col-span-1 space-y-8">
            <GenerationForm
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              disabled={user.generations_used_this_month >= TIER_LIMITS[user.subscription_tier]}
            />

            <GenerationHistory
              generations={generations}
              onSelect={handleSelectGeneration}
              selectedId={currentGenerationId}
            />
          </div>

          {/* Right Column - Preview */}
          <div className="lg:col-span-2">
            <PreviewFrame
              html={generatedHtml}
              isGenerating={isGenerating}
              generationId={currentGenerationId}
              canDownload={user.subscription_tier !== 'FREE'}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
