# Recipe Sharing Platform

A web application where users can upload and browse recipes. Built with Next.js and Supabase.

## Features

- **User Authentication**: Sign up, log in, log out with Supabase Auth. Password reset support.
- **Recipe Management**: Upload recipes with title, ingredients, steps, optional image, and category.
- **Browse & View**: Browse all recipes and view detailed recipe pages.
- **Search & Filter**: Keyword search and filter by category (appetizers, desserts, main courses, etc.).
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS.

## Tech Stack

- **Frontend**: Next.js 16, React 19, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth)
- **Deployment**: Vercel (recommended), Supabase Cloud

## Getting Started

### 1. Clone and install

```bash
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Go to **Project Settings** → **API** and copy:
   - Project URL
   - Anon (public) key

3. Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

4. In the Supabase SQL Editor, run the schema from `supabase/schema.sql`.

### 3. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
├── app/
│   ├── auth/           # Auth routes (callback, forgot-password, error)
│   ├── login/          # Login page
│   ├── signup/         # Signup page
│   ├── recipes/        # Recipe listing, detail, new
│   └── page.tsx        # Home page
├── components/         # React components
├── utils/supabase/     # Supabase client (server, client, middleware)
├── supabase/
│   ├── schema.sql      # Database schema and RLS
│   └── types.ts        # TypeScript types
└── lib/                # Shared utilities
```

## Deploy on Vercel

1. Push to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as environment variables.
4. Deploy.
