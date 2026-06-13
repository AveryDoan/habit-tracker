https://habit-tracker-omega-ruby.vercel.app/

# Habit Tracker

A beautiful habit tracking web app with spreadsheet-style grid and rich charts, built with Next.js, Supabase, and Tailwind CSS.

## Stack
- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS (sage green theme)
- **Charts**: Recharts
- **Database**: Supabase (PostgreSQL)
- **Hosting**: Vercel

## Setup

### 1. Supabase
1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run `src/lib/database.sql`
3. Copy your project URL and anon key

### 2. Environment Variables
Create a `.env.local` file:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

### 3. Local Development
```bash
npm install
npm run dev
```

### 4. Deploy to Vercel
1. Push this repo to GitHub
2. Import the repo in [vercel.com](https://vercel.com)
3. Add the two env vars under **Settings > Environment Variables**
4. Deploy!

## Features
- ✅ Add custom habits with name, monthly goal & colour
- ✅ Spreadsheet-style grid grouped by week
- ✅ Click to toggle completion per day
- ✅ Stats bar: completion %, top habits, progress bars
- ✅ Charts tab: area chart, donut, bar, line, weekly breakdown
- ✅ Month navigation
- ✅ Supabase real-time persistence
