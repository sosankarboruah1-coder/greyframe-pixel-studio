# GREYFRAME PIXEL STUDIO — Public Website Starter

This is a deployable Next.js website starter. It is not online until you connect Supabase and deploy it to Vercel.

## 1. Supabase setup
1. Open your Supabase project.
2. Go to SQL Editor, create a new query, paste `supabase/schema.sql`, and run it.
3. In Project Settings > API Keys, copy the Project URL and the **Publishable** key (`sb_publishable_...`). Never use or expose a Secret key in browser code.

## 2. GitHub
Upload all files and folders in this project to the root of your GitHub repository. Do not upload `.env` files or passwords.

## 3. Deploy on Vercel
1. Sign in at https://vercel.com using GitHub.
2. Import `greyframe-pixel-studio`.
3. Add these Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase Publishable key
   - `NEXT_PUBLIC_SITE_URL` = your Vercel website URL (after first deployment, set this and redeploy)
4. Deploy. Vercel will build and publish the website.

## 4. Promote your own account to admin
After enabling Supabase Authentication > Providers > Email and signing up through an authentication flow, run this SQL in Supabase SQL Editor, replacing the email:
```sql
update public.profiles
set role = 'admin'
where id = (select id from auth.users where email = 'YOUR-LOGIN-EMAIL');
```
This starter's homepage and watch pages are public. The database schema includes likes, comments and watchlist tables, but the current UI does not yet include viewer sign-in, comments, likes, or an admin upload dashboard.

## Important limitations
- The project is a starter and needs configuration and testing before production use.
- Video files are limited to 200 MB in the starter storage policy. Direct file playback is not adaptive streaming.
- For a large public video platform, use a dedicated video streaming provider and add moderation, upload management, authentication UI, rate limits, backups and monitoring.
- Public database access is governed by Row Level Security (RLS). Review policies before publishing.
