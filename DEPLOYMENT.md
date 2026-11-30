# Digital Intelligence — Production Deployment Setup (GitHub + Supabase + Vercel)

## 1. Supabase Production Setup
1. Create a new project in [Supabase](https://supabase.com).
2. Open the **SQL Editor** and run the database migrations in order:
   - [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql)
   - [`supabase/migrations/002_rls_policies.sql`](supabase/migrations/002_rls_policies.sql)
3. Under **Authentication → Providers**, enable **Email** (and optionally confirm email verification).
4. Under **Authentication → URL Configuration**:
   - Set **Site URL** to your production Vercel URL (e.g., `https://digital-intelligence.vercel.app`).
   - Add Redirect URLs: `https://your-domain.vercel.app/**`.
5. Under **Project Settings → API**, copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (keep strictly server-side!)

## 2. Promote Your First Administrator Account
After registering your account on the live site:
1. Find your user's UUID in **Supabase → Authentication → Users**.
2. Run in **Supabase SQL Editor**:
```sql
insert into public.user_roles (user_id, role)
values ('YOUR-USER-UUID-HERE', 'admin')
on conflict (user_id, role) do nothing;
```

## 3. Push to GitHub
```bash
git init
git add .
git commit -m "Initial production release of Digital Intelligence"
git branch -M main
git remote add origin https://github.com/<your-org>/digital-intelligence.git
git push -u origin main
```

## 4. Deploy to Vercel
1. Go to [Vercel](https://vercel.com/new) and import your GitHub repository.
2. Framework Preset is automatically detected as **Next.js**.
3. Add the following **Environment Variables** in Vercel Project Settings (Production & Preview):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (Server-only — do NOT prefix with `NEXT_PUBLIC_`)
   - `NEXT_PUBLIC_APP_URL` (e.g. `https://your-domain.vercel.app`)
   - `INTELLIGENCE_INGEST_SECRET` (random 32+ character string)
4. Click **Deploy**.

## 5. Post-Deployment Verification
- Check `https://your-domain.vercel.app/api/health` returns `{"status":"ok"}`.
- Verify `/sitemap.xml` and `/robots.txt` load cleanly.
- Test registration/login, `/academy`, `/flashcards`, `/threats`, `/news`, `/glossary`, `/dashboard`, and `/admin`.
