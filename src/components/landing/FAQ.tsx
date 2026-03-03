'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'How does SiteForge AI work?',
    answer:
      'Simply describe the business in plain English (e.g., "A plumber in Austin, TX specializing in emergency repairs"). Our AI analyzes your input and generates a complete, professional website with proper structure, SEO optimization, and conversion-focused design. The whole process takes about 30 seconds.',
  },
  {
    question: 'Can I edit the generated websites?',
    answer:
      'Yes! You can download the generated website as a ZIP file containing clean HTML and CSS. The code is well-structured and uses TailwindCSS, making it easy to customize in any code editor. You can also regenerate with different prompts to get variations.',
  },
  {
    question: 'What happens if I run out of generations?',
    answer:
      'Your generation count resets at the start of each billing period. If you need more generations, you can upgrade your plan at any time. Unused generations do not roll over to the next month.',
  },
  {
    question: 'Is the Free plan really free?',
    answer:
      'Yes! The Free plan gives you 2 generations per month with no credit card required. The only limitation is that free websites include a small SiteForge watermark. Upgrade to Pro to remove it.',
  },
  {
    question: 'Can I use generated websites for my clients?',
    answer:
      'Absolutely! Pro and Agency users can use generated websites commercially with no restrictions. Agency users also get white-label options with no SiteForge branding at all.',
  },
  {
    question: 'What makes SiteForge different from other website builders?',
    answer:
      "Unlike drag-and-drop builders, SiteForge creates complete websites from scratch using AI. Each website is unique, conversion-optimized, and SEO-friendly. There's no learning curve - just describe what you need and get a professional result.",
  },
  {
    question: 'Do you offer refunds?',
    answer:
      'Yes, we offer a 14-day money-back guarantee on all paid plans. If you\'re not satisfied for any reason, contact our support team for a full refund.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer:
      "Yes, you can cancel your subscription at any time from your dashboard. You'll continue to have access until the end of your billing period, and you won't be charged again.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Everything you need to know about SiteForge AI.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-xl border border-gray-200 bg-white overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  <svg
                    className={`h-5 w-5 flex-shrink-0 text-gray-500 transition-transform duration-200 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600">
              Still have questions?{' '}
              <a
                href="mailto:support@siteforge.ai"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Contact our support team
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
