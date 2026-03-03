import Link from 'next/link';

const tiers = [
  {
    name: 'Free',
    id: 'free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for trying out SiteForge AI',
    features: [
      '2 website generations per month',
      'Live preview',
      'Basic templates',
      'TailwindCSS styling',
      'Mobile responsive',
    ],
    limitations: [
      'SiteForge watermark',
      'No ZIP download',
      'Standard queue',
    ],
    buttonText: 'Start Free',
    buttonLink: '/signup',
    highlighted: false,
  },
  {
    name: 'Pro',
    id: 'pro',
    price: '$29',
    period: '/month',
    description: 'For freelancers and small agencies',
    features: [
      '50 website generations per month',
      'Live preview',
      'All templates',
      'TailwindCSS styling',
      'Mobile responsive',
      'SEO optimization',
      'ZIP download',
      'No watermark',
      'Generation history',
      'Priority support',
    ],
    limitations: [],
    buttonText: 'Get Started',
    buttonLink: '/signup?plan=pro',
    highlighted: true,
  },
  {
    name: 'Agency',
    id: 'agency',
    price: '$99',
    period: '/month',
    description: 'For agencies serving multiple clients',
    features: [
      '200 website generations per month',
      'Everything in Pro',
      'White-label (no branding)',
      'Priority generation queue',
      'Bulk generation API',
      'Custom templates (coming soon)',
      'Dedicated support',
      'Team members (coming soon)',
    ],
    limitations: [],
    buttonText: 'Contact Sales',
    buttonLink: '/signup?plan=agency',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Simple, Transparent{' '}
            <span className="gradient-text">Pricing</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Start free, upgrade when you need more. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3 px-4 sm:px-6 lg:px-8">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative rounded-2xl bg-white p-8 shadow-sm ring-1 ${
                tier.highlighted
                  ? 'ring-2 ring-primary-600 scale-105'
                  : 'ring-gray-200'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-primary-600 px-4 py-1 text-sm font-semibold text-white">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900">{tier.name}</h3>
                <p className="mt-1 text-sm text-gray-500">{tier.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                <span className="text-gray-500">{tier.period}</span>
              </div>

              <Link
                href={tier.buttonLink}
                className={`block w-full rounded-lg py-3 px-4 text-center text-sm font-semibold transition-colors ${
                  tier.highlighted
                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {tier.buttonText}
              </Link>

              <div className="mt-8">
                <p className="text-sm font-semibold text-gray-900 mb-4">
                  What&apos;s included:
                </p>
                <ul className="space-y-3">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg
                        className="h-5 w-5 flex-shrink-0 text-green-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="ml-3 text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                  {tier.limitations.map((limitation, index) => (
                    <li key={`limit-${index}`} className="flex items-start">
                      <svg
                        className="h-5 w-5 flex-shrink-0 text-gray-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="ml-3 text-sm text-gray-400">{limitation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-gray-500">
            All plans include 14-day money-back guarantee. Need a custom plan?{' '}
            <a href="mailto:hello@siteforge.ai" className="text-primary-600 hover:text-primary-700 font-medium">
              Contact us
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
