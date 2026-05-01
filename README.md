# MoneyStart AI

> AI-powered personalized plan to start making money online.

Generate a custom 7-14 day roadmap based on your skills, interests, and income goals. Get actionable steps, recommended methods (freelancing, affiliate marketing, content creation, etc.), and the top 3 things to do today.

## Features

- **AI-Generated Plans** — OpenAI-powered personalized recommendations
- **Landing Page** — Modern dark-mode UI with smooth animations
- **Auth** — Simple email-based login (magic link)
- **Dashboard** — View and manage saved plans
- **Premium Placeholder** — Upgrade button ready for payment integration

## Tech Stack

- **Frontend**: Next.js 15, React, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend**: Next.js API Routes (App Router)
- **AI**: OpenAI `gpt-4o-mini`
- **Database**: SQLite via Turso (`team-db` CLI)

## Getting Started

### 1. Clone or download the project

```bash
git clone https://github.com/simonpalotas/moneystart-ai.git
cd moneystart-ai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

Get your API key at [platform.openai.com](https://platform.openai.com)

### 4. Set up the database

```bash
team-db "CREATE TABLE IF NOT EXISTS users (email TEXT PRIMARY KEY, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)"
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

3. Add `OPENAI_API_KEY` in Vercel environment variables

## API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/generate` | POST | Generate a personalized plan |
| `/api/auth/magic-link` | POST | Register/login with email |
| `/api/plans` | GET | Fetch user's saved plans |
| `/api/upgrade` | POST | Premium placeholder |

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Landing page
│   ├── auth/page.tsx     # Login page
│   ├── generate/page.tsx # Plan input form
│   ├── results/page.tsx  # Plan display
│   ├── dashboard/page.tsx # Saved plans
│   └── api/             # API routes
├── components/
│   └── Navbar.tsx
└── lib/
    └── db.ts             # Database helper
```

## License

MIT
