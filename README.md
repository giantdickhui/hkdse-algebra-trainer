# HKDSE Algebra Trainer (Website Starter)

This is a no‑code‑friendly starter you can deploy with Vercel.

## Quick Start
1. Create a GitHub account (if you don't have one).
2. Download this project as a ZIP (below), unzip it.
3. On GitHub → New Repository → **Add file** → **Upload files** → drag the **folder contents** (not the zip) and **Commit**.
4. Go to Vercel.com → Sign in with GitHub → **New Project** → select your repo → **Deploy**.
5. Open your site URL (e.g. https://your-name.vercel.app).

## Local Run (optional)
- Install Node.js 18+. Then in the folder:
  ```bash
  npm install
  npm run dev
  ```

## Supabase (optional for later)
- When ready, create a Supabase project, run `supabase/schema.sql` in SQL Editor, and add env keys to Vercel Project Settings → Environment Variables:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
