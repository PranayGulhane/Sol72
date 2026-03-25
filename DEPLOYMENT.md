# Deployment Guide — Vercel + Supabase

This guide deploys the website on **Vercel** (hosting) with **Supabase** (managed PostgreSQL database).

---

## Part 1 — Supabase (Database)

### 1. Create a Supabase Project

1. Go to https://supabase.com and sign up / log in
2. Click **New Project**
3. Fill in:
   - **Name:** solution72
   - **Database Password:** set a strong password (save it)
   - **Region:** pick the closest to your users
4. Click **Create new project** and wait ~2 minutes for it to provision

### 2. Get the Connection String

1. In your project, go to **Settings → Database**
2. Scroll down to **Connection string**
3. Select **URI** tab
4. Copy the string — it looks like:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxxxxxxxxxxx.supabase.co:5432/postgres
   ```
5. Replace `[YOUR-PASSWORD]` with the database password you set above
6. If your password has `@` encode it as `%40`

### 3. Push the Schema to Supabase

Update your local `.env.local` temporarily with the Supabase URL:

```
DATABASE_URL=postgresql://postgres:your_password@db.xxxx.supabase.co:5432/postgres
```

Then run:

```bash
pnpm --filter @workspace/db run db:push
```

This creates all 4 tables in your Supabase database. You can verify them in the Supabase dashboard under **Table Editor**.

---

## Part 2 — Vercel (Hosting)

### 1. Push Your Code to GitHub

1. Create a new repository on https://github.com
2. Push your code:

```bash
git add .
git commit -m "ready for deployment"
git remote add origin https://github.com/your-username/your-repo.git
git push -u origin main
```

### 2. Import Project on Vercel

1. Go to https://vercel.com and sign up / log in with GitHub
2. Click **Add New → Project**
3. Find and select your GitHub repository, click **Import**
4. Vercel will auto-detect it as a Next.js project

### 3. Configure Environment Variables

Before deploying, scroll down to **Environment Variables** and add:

| Name | Value |
|------|-------|
| `DATABASE_URL` | Your Supabase connection string |
| `GROQ_API_KEY` | Your Groq API key from https://console.groq.com |

### 4. Deploy

Click **Deploy**. Vercel will build and deploy the project. Takes about 2 minutes.

Your site will be live at: `https://your-project-name.vercel.app`

---

## Part 3 — After Deployment

### Custom Domain (optional)

1. In Vercel, go to your project → **Settings → Domains**
2. Add your domain and follow the DNS instructions

### Updating the Site

Every time you push to the `main` branch, Vercel automatically rebuilds and redeploys:

```bash
git add .
git commit -m "your update"
git push
```

### Viewing Logs

- Vercel dashboard → your project → **Deployments** → click a deployment → **Functions** tab for API route logs
- Supabase dashboard → **Table Editor** to view submitted contacts, leads, quotes

---

## Environment Variables Summary

| Variable | Where to get it | Required |
|----------|----------------|----------|
| `DATABASE_URL` | Supabase → Settings → Database → URI | Yes |
| `GROQ_API_KEY` | https://console.groq.com → API Keys | Yes |

---

## Troubleshooting

**Build fails on Vercel**
Check the build logs. Common cause: missing environment variables. Make sure both `DATABASE_URL` and `GROQ_API_KEY` are set in Vercel's environment variables.

**API routes return 500 errors**
Usually a database connection issue. Verify the `DATABASE_URL` is correct and the Supabase project is active (free tier pauses after 1 week of inactivity).

**Supabase project paused**
Free tier Supabase projects pause after 1 week of inactivity. Go to the Supabase dashboard and click **Restore project**.

**Schema changes after deployment**
Update `.env.local` with the Supabase URL and run `pnpm --filter @workspace/db run db:push` locally to push schema changes to production.
