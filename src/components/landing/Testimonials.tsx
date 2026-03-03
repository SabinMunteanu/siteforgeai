const testimonials = [
  {
    content:
      "SiteForge AI has completely transformed how I deliver websites to my clients. What used to take days now takes minutes. My clients are blown away by the quality.",
    author: 'Sarah Mitchell',
    role: 'Freelance Web Designer',
    avatar: 'SM',
    rating: 5,
  },
  {
    content:
      "We've tried other AI website builders, but SiteForge is on another level. The conversion-focused designs actually help our clients get more leads. Worth every penny.",
    author: 'Michael Chen',
    role: 'Agency Owner, DigitalFirst',
    avatar: 'MC',
    rating: 5,
  },
  {
    content:
      "As a marketing consultant, I needed a fast way to create landing pages for local businesses. SiteForge AI is now my secret weapon. The white-label feature is a game-changer.",
    author: 'Jessica Rodriguez',
    role: 'Marketing Consultant',
    avatar: 'JR',
    rating: 5,
  },
  {
    content:
      "I was skeptical about AI-generated websites, but the quality is incredible. The SEO optimization alone has helped my clients rank higher on Google.",
    author: 'David Park',
    role: 'SEO Specialist',
    avatar: 'DP',
    rating: 5,
  },
  {
    content:
      "Finally, a tool that understands local business needs! I've generated over 50 websites this month alone. My productivity has skyrocketed.",
    author: 'Amanda Foster',
    role: 'Digital Agency Director',
    avatar: 'AF',
    rating: 5,
  },
  {
    content:
      "The mobile-responsive designs are perfect every time. No more manual tweaking. SiteForge handles it all automatically.",
    author: 'Robert Williams',
    role: 'Web Developer',
    avatar: 'RW',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Loved by{' '}
            <span className="gradient-text">Thousands of Professionals</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            See what agencies, freelancers, and consultants are saying about SiteForge AI.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 px-4 sm:px-6 lg:px-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="card transition-all duration-300 hover:shadow-lg"
            >
              {/* Stars */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-5 w-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-600 leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="mt-6 flex items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-purple-500 text-white font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div className="ml-3">
                  <p className="text-sm font-semibold text-gray-900">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 rounded-2xl bg-gradient-to-r from-primary-600 to-purple-600 py-12 px-8 mx-4 sm:mx-6 lg:mx-8">
          <div className="grid gap-8 text-center sm:grid-cols-3">
            <div>
              <p className="text-4xl font-bold text-white">10,000+</p>
              <p className="mt-1 text-primary-100">Websites Generated</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">2,500+</p>
              <p className="mt-1 text-primary-100">Happy Users</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">4.9/5</p>
              <p className="mt-1 text-primary-100">Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
