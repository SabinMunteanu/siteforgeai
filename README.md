# SiteForge AI

A production-ready, subscription-based AI website generator SaaS for local businesses. Generate stunning, conversion-optimized websites in seconds using GPT-4o.

![SiteForge AI](https://via.placeholder.com/1200x630/3b82f6/ffffff?text=SiteForge+AI)

## Features

- 🤖 **AI-Powered Generation** - GPT-4o generates complete, production-ready HTML websites
- 📱 **Mobile Responsive** - All generated websites are fully responsive using TailwindCSS
- 🔍 **SEO Optimized** - Proper meta tags, headings, Open Graph data included
- 💳 **Stripe Subscriptions** - Three tiers: FREE, PRO, AGENCY
- 🔐 **Secure Authentication** - Supabase Auth with email/password and OAuth
- 📊 **Usage Tracking** - Monthly generation limits per tier
- 📥 **ZIP Download** - Download generated websites (PRO/AGENCY)
- 🏷️ **White Label** - No branding on AGENCY tier
- 📜 **Generation History** - Access all previous generations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Payments**: Stripe
- **AI**: OpenAI GPT-4o
- **Deployment**: Vercel

## Pricing Tiers

| Feature | FREE | PRO ($29/mo) | AGENCY ($99/mo) |
|---------|------|--------------|-----------------|
| Generations/month | 2 | 50 | 200 |
| Live Preview | ✅ | ✅ | ✅ |
| SEO Optimization | ✅ | ✅ | ✅ |
| Mobile Responsive | ✅ | ✅ | ✅ |
| ZIP Download | ❌ | ✅ | ✅ |
| No Watermark | ❌ | ✅ | ✅ |
| Priority Queue | ❌ | ❌ | ✅ |
| White Label | ❌ | ❌ | ✅ |

## Project Structure

```
siteforge-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/callback/      # OAuth callback
│   │   │   ├── download/           # ZIP download endpoint
│   │   │   ├── generate/           # AI generation endpoint
│   │   │   ├── generations/        # CRUD for generations
│   │   │   ├── stripe/
│   │   │   │   ├── checkout/       # Create checkout session
│   │   │   │   ├── portal/         # Customer portal
│   │   │   │   └── webhook/        # Stripe webhooks
│   │   │   └── user/               # User profile
│   │   ├── dashboard/              # Dashboard page
│   │   ├── login/                  # Login page
│   │   ├── signup/                 # Signup page
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx                # Landing page
│   ├── components/
│   │   ├── dashboard/
│   │   │   ├── GenerationForm.tsx
│   │   │   ├── GenerationHistory.tsx
│   │   │   ├── PreviewFrame.tsx
│   │   │   └── UsageStats.tsx
│   │   └── landing/
│   │       ├── FAQ.tsx
│   │       ├── Features.tsx
│   │       ├── Footer.tsx
│   │       ├── Hero.tsx
│   │       ├── Navbar.tsx
│   │       ├── Pricing.tsx
│   │       └── Testimonials.tsx
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts           # Browser client
│   │   │   ├── middleware.ts       # Session refresh
│   │   │   └── server.ts           # Server client
│   │   ├── ai.ts                   # OpenAI integration
│   │   ├── stripe.ts               # Stripe helpers
│   │   └── utils.ts                # Utility functions
│   ├── types/
│   │   └── index.ts                # TypeScript types
│   └── middleware.ts               # Auth middleware
├── supabase/
│   └── schema.sql                  # Database schema
├── .env.example
├── package.json
├── tailwind.config.ts
└── README.md
```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key

# Stripe Price IDs
STRIPE_PRO_PRICE_ID=price_your_pro_monthly_price_id
STRIPE_AGENCY_PRICE_ID=price_your_agency_monthly_price_id

# OpenAI
OPENAI_API_KEY=sk-your_openai_api_key

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Setup Instructions

### 1. Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd siteforge-ai

# Install dependencies
npm install
```

### 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)

2. Go to **Settings > API** and copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`

3. Go to **SQL Editor** and run the contents of `supabase/schema.sql`

4. Enable Email Auth:
   - Go to **Authentication > Providers**
   - Enable Email provider
   - Configure email templates if desired

5. (Optional) Enable OAuth Providers:
   - Go to **Authentication > Providers**
   - Enable Google and/or GitHub
   - Configure OAuth credentials from respective platforms

### 3. Stripe Setup

1. Create a Stripe account at [stripe.com](https://stripe.com)

2. Get your API keys from **Developers > API keys**:
   - Publishable key → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - Secret key → `STRIPE_SECRET_KEY`

3. Create Products and Prices:
   - Go to **Products** and create two products:
   
   **Pro Plan ($29/month)**
   - Name: "SiteForge Pro"
   - Price: $29.00 USD, recurring monthly
   - Copy the Price ID → `STRIPE_PRO_PRICE_ID`
   
   **Agency Plan ($99/month)**
   - Name: "SiteForge Agency"
   - Price: $99.00 USD, recurring monthly
   - Copy the Price ID → `STRIPE_AGENCY_PRICE_ID`

4. Configure Customer Portal:
   - Go to **Settings > Billing > Customer portal**
   - Enable the customer portal
   - Configure allowed actions (update payment method, cancel subscription, etc.)

### 4. Stripe Webhook Setup

#### For Local Development:

1. Install Stripe CLI:
   ```bash
   # Windows (scoop)
   scoop install stripe
   
   # macOS (brew)
   brew install stripe/stripe-cli/stripe
   ```

2. Login to Stripe CLI:
   ```bash
   stripe login
   ```

3. Forward webhooks to localhost:
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```

4. Copy the webhook signing secret → `STRIPE_WEBHOOK_SECRET`

#### For Production (Vercel):

1. Go to **Developers > Webhooks** in Stripe Dashboard

2. Add endpoint:
   - URL: `https://your-domain.vercel.app/api/stripe/webhook`
   - Events to listen for:
     - `checkout.session.completed`
     - `invoice.payment_succeeded`
     - `customer.subscription.updated`
     - `customer.subscription.deleted`

3. Copy the Signing secret → `STRIPE_WEBHOOK_SECRET`

### 5. OpenAI Setup

1. Create an account at [platform.openai.com](https://platform.openai.com)

2. Go to **API Keys** and create a new key

3. Copy the key → `OPENAI_API_KEY`

4. Ensure you have access to GPT-4o (or adjust the model in `src/lib/ai.ts`)

### 6. Run Locally

```bash
# Start the development server
npm run dev

# In another terminal, forward Stripe webhooks
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Visit [http://localhost:3000](http://localhost:3000)

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and import your repository

2. Add all environment variables from `.env.local`
   - Update `NEXT_PUBLIC_APP_URL` to your Vercel domain

3. Deploy!

### 3. Post-Deployment

1. Update Supabase Auth:
   - Go to **Authentication > URL Configuration**
   - Add your Vercel URL to "Site URL"
   - Add `https://your-domain.vercel.app/api/auth/callback` to "Redirect URLs"

2. Update Stripe Webhook:
   - Add production webhook endpoint (see Webhook Setup above)

## How AI Generation Works

The AI generation process follows these steps:

1. **User Input**: User provides a business description with optional parameters (business name, type, primary color)

2. **Prompt Construction**: The system builds a detailed prompt combining:
   - System prompt with strict requirements (valid HTML, TailwindCSS, responsive, SEO, etc.)
   - User's business description
   - Optional customization parameters

3. **API Call**: Request sent to OpenAI's GPT-4o model with:
   - Temperature: 0.7 (balanced creativity)
   - Max tokens: 8000 (enough for full page)

4. **Validation**: Response is validated for:
   - Valid HTML structure (DOCTYPE, html, head, body tags)
   - Proper closing tags
   - TailwindCSS CDN inclusion

5. **Watermark**: For FREE tier, a SiteForge watermark is added

6. **Storage**: Generation saved to database with user association

7. **Response**: HTML returned to client for preview

### Prompt Requirements

The AI is instructed to generate:
- Complete HTML document with TailwindCSS CDN
- Mobile-responsive design
- SEO meta tags and Open Graph data
- Semantic HTML elements
- Conversion-focused layout with clear CTAs
- Multiple sections (nav, hero, features, about, testimonials, contact, footer)

## Testing

### Test Accounts

For Stripe testing, use these test card numbers:
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`

### Test Webhook Events

```bash
# Trigger test events
stripe trigger checkout.session.completed
stripe trigger invoice.payment_succeeded
stripe trigger customer.subscription.updated
stripe trigger customer.subscription.deleted
```

## Common Issues

### "User not found" error
- Ensure the database trigger for creating users on signup is active
- Check Supabase logs for errors

### Stripe webhook failures
- Verify the webhook secret matches
- Check that the endpoint URL is correct
- Ensure webhook events are properly configured

### AI generation fails
- Check OpenAI API key validity
- Verify you have GPT-4o access
- Check API usage limits

## License

MIT License - feel free to use this for your own SaaS projects!

## Support

For issues or questions, please open a GitHub issue.

---

Built with ⚡ by SiteForge AI
