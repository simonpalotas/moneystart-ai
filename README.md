# MoneyStart AI

> AI-powered personalized plan to start making money online.

Generate a custom 7-14 day roadmap based on your skills, interests, and income goals. Get actionable steps, recommended methods (freelancing, affiliate marketing, content creation, etc.), and the top 3 things to do today.

## Features

- **AI-Generated Plans** — OpenAI-powered personalized recommendations
- **Landing Page** — Modern dark-mode UI with smooth animations
- **Auth** — Simple email-based login (magic link)
- **Dashboard** — View and manage saved plans
- **Free & Premium** — Free users get 1 plan/month; Premium ($5/month) gets unlimited

## Tech Stack

- **Frontend**: Next.js 15, React, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend**: Next.js API Routes (App Router)
- **AI**: OpenAI `gpt-4o-mini`
- **Database**: SQLite via Turso (`team-db` CLI)
- **Payments**: Stripe ($5/month Premium)

## Getting Started

### 1. Clone the project

```bash
git clone https://github.com/simonpalotas/moneystart-ai.git
cd moneystart-ai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment variables

Create a `.env.local` file in the root:

```env
OPENAI_API_KEY=sk_...           # From platform.openai.com
STRIPE_SECRET_KEY=sk_test_...     # From dashboard.stripe.com/test/apikeys
STRIPE_WEBHOOK_SECRET=whsec_... # From dashboard.stripe.com/test/webhooks
```

### 4. Set up the database

```bash
team-db "CREATE TABLE IF NOT EXISTS users (email TEXT PRIMARY KEY, is_premium INTEGER DEFAULT 0, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)"
team-db "CREATE TABLE IF NOT EXISTS plans (id TEXT PRIMARY KEY, user_email TEXT, title TEXT, method TEXT, status TEXT, description TEXT, daily_steps TEXT, top_actions TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)"
```

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 6. Build for production

```bash
npm run build
npm start
```

## Deployment to Vercel

1. Push to GitHub:
```bash
git remote add origin https://github.com/simonpalotas/moneystart-ai.git
git branch -M main
git push -u origin main
```

2. Connect repo to [Vercel](https://vercel.com) — it auto-deploys on push

3. Add environment variables in Vercel:
   - `OPENAI_API_KEY`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`

4. Set up Stripe webhook locally for testing:
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/generate` | POST | Generate a personalized plan |
| `/api/auth/magic-link` | POST | Register/login with email |
| `/api/plans` | GET | Fetch user's saved plans |
| `/api/stripe/checkout` | POST | Start $5/month checkout |
| `/api/stripe/webhook` | POST | Handle Stripe events |
| `/api/upgrade` | POST | Premium placeholder |

## Plans & Pricing

- **Free**: 1 plan generation per 30 days
- **Premium ($5/month)**: Unlimited plan generations

Upgrade button on the dashboard starts a Stripe checkout session.

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── auth/page.tsx         # Login page
│   ├── generate/page.tsx       # Plan input form
│   ├── results/page.tsx       # Plan display
│   ├── dashboard/page.tsx      # Saved plans + upgrade
│   ├── stripe/
│   │   ├── success/page.tsx   # Checkout success
│   │   └── cancel/page.tsx    # Checkout cancel
│   └── api/                   # API routes
├── components/
│   └── Navbar.tsx
└── lib/
    └── db.ts                  # Database helper
```

## License

MIT
