# Finish Media

Premier talent management agency platform representing musicians, dancers, actors, models, and creative artists, alongside event production, promotions, ambassadorial partnerships, and Finish Logistics.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Database:** Supabase (PostgreSQL)
- **Email:** Resend API (contact, partner, and talent application notifications)
- **Media:** Cloudinary
- **Styling:** Tailwind CSS 4

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Type check & production build
npx tsc --noEmit
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Setup

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Run [`supabase_finishmedia_schema.sql`](supabase_finishmedia_schema.sql) in the Supabase SQL Editor.
3. Run [`supabase_finishmedia_seed.sql`](supabase_finishmedia_seed.sql) to populate initial talents, events, promotions, and gallery items.
4. Configure `.env.local` using [`.env.example`](.env.example).
5. Access the admin dashboard at `/locker`.
