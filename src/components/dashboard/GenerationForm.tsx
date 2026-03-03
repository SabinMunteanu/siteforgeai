'use client';

import { useState } from 'react';

interface GenerationFormProps {
  onGenerate: (prompt: string, options?: {
    businessName?: string;
    businessType?: string;
    primaryColor?: string;
  }) => void;
  isGenerating: boolean;
  disabled: boolean;
}

const businessTypes = [
  'Restaurant',
  'Plumber',
  'Electrician',
  'Dentist',
  'Law Firm',
  'Real Estate',
  'Gym / Fitness',
  'Beauty Salon',
  'Auto Repair',
  'Cleaning Service',
  'Photography',
  'Consulting',
  'Other',
];

export default function GenerationForm({ onGenerate, isGenerating, disabled }: GenerationFormProps) {
  const [prompt, setPrompt] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#3b82f6');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isGenerating || disabled) return;

    onGenerate(prompt, {
      businessName: businessName || undefined,
      businessType: businessType || undefined,
      primaryColor: primaryColor || undefined,
    });
  };

  const examplePrompts = [
    'A modern Italian restaurant in downtown Chicago with a cozy atmosphere',
    'Professional dental clinic focusing on family dentistry and cosmetic procedures',
    'Local plumbing company offering 24/7 emergency services in Austin, TX',
    'Boutique real estate agency specializing in luxury homes',
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900">Generate Website</h3>
      <p className="mt-1 text-sm text-gray-500">
        Describe the business and we&apos;ll create a professional website.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700">
            Business Description
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="E.g., A family-owned bakery in Seattle specializing in artisan breads and French pastries..."
            rows={4}
            className="input mt-1 resize-none"
            disabled={disabled || isGenerating}
          />
        </div>

        {/* Example prompts */}
        <div>
          <p className="text-xs text-gray-500 mb-2">Try an example:</p>
          <div className="flex flex-wrap gap-2">
            {examplePrompts.slice(0, 2).map((example, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setPrompt(example)}
                className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors truncate max-w-[200px]"
                title={example}
              >
                {example.slice(0, 30)}...
              </button>
            ))}
          </div>
        </div>

        {/* Advanced options toggle */}
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-sm text-primary-600 hover:text-primary-700 flex items-center"
        >
          <svg
            className={`h-4 w-4 mr-1 transition-transform ${showAdvanced ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
          Advanced Options
        </button>

        {/* Advanced options */}
        {showAdvanced && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            <div>
              <label htmlFor="businessName" className="block text-sm font-medium text-gray-700">
                Business Name (optional)
              </label>
              <input
                id="businessName"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="E.g., Joe's Bakery"
                className="input mt-1"
                disabled={disabled || isGenerating}
              />
            </div>

            <div>
              <label htmlFor="businessType" className="block text-sm font-medium text-gray-700">
                Business Type (optional)
              </label>
              <select
                id="businessType"
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="input mt-1"
                disabled={disabled || isGenerating}
              >
                <option value="">Select a type...</option>
                {businessTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="primaryColor" className="block text-sm font-medium text-gray-700">
                Primary Color
              </label>
              <div className="mt-1 flex items-center gap-3">
                <input
                  id="primaryColor"
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="h-10 w-20 rounded cursor-pointer border border-gray-300"
                  disabled={disabled || isGenerating}
                />
                <span className="text-sm text-gray-500">{primaryColor}</span>
              </div>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={!prompt.trim() || isGenerating || disabled}
          className="btn-primary w-full"
        >
          {isGenerating ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin h-5 w-5 mr-2"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Generating...
            </span>
          ) : disabled ? (
            'Monthly Limit Reached'
          ) : (
            <>
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Generate Website
            </>
          )}
        </button>
      </form>
    </div>
  );
}
