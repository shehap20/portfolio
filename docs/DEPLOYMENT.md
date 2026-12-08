# Deployment Guide (Vercel + Supabase)

This guide walks through deploying the portfolio to **Vercel** with **Supabase** as the database, storage, and authentication backend.

---

## 1. Push the Project to GitHub

If the repository is not on GitHub yet, initialize Git, commit your files, and push to a new GitHub repository (run one command at a time in PowerShell):

```powershell
git init
```

```powershell
git add .
```

```powershell
git commit -m "Initial portfolio release"
```

```powershell
git branch -M main
```

```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
```

```powershell
git push -u origin main
```

> Never commit `.env.local` — `.gitignore` excludes `.env*` while keeping `.env.example`.

---

## 2. Import the Repository in Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New… → Project**.
3. Select your GitHub repository and click **Import**.
4. Keep the detected **Next.js** framework preset and **pnpm** install/build settings.
5. **Do not click Deploy yet** — add your environment variables first (Step 3).

---

## 3. Environment Variables Checklist

In Vercel → **Project Settings → Environment Variables**, add the variables below:

| Variable Name | Where to Get It | Environments | Visibility |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your Vercel URL (`https://your-app.vercel.app`) or custom domain (`https://yourdomain.com`), no trailing slash | Production, Preview | Public |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard → **Project Settings → API → Project URL** | Production, Preview | Public |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard → **Project Settings → API → `anon` `public` key** | Production, Preview | Public |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → **Project Settings → API → `service_role` `secret` key** | Production, Preview | **Secret** (Server-only) |
| `RESEND_API_KEY` *(optional)* | [resend.com](https://resend.com) → **API Keys** (for contact form email alerts) | Production, Preview | **Secret** (Server-only) |
| `CONTACT_NOTIFY_EMAIL` *(optional)* | Email address that receives contact form notifications (also supports `CONTACT_TO_EMAIL`) | Production, Preview | **Secret** / Config |

---

## 4. Deploy

1. Click **Deploy** in Vercel and wait for the build to finish.
2. Once deployed, copy your production URL (e.g., `https://shehap-portfolio.vercel.app`).
3. If you left `NEXT_PUBLIC_SITE_URL` as a placeholder, update it to your real Vercel URL (or custom domain) and redeploy so `sitemap.xml`, `robots.txt`, canonical links, and OG images use the live domain.
4. Enable **Analytics** and **Speed Insights** in your Vercel project dashboard (the components are already wired up for production).

---

## 5. Configure Supabase Auth URLs

For admin login (`/admin/login`) to work in production:

1. Open **Supabase Dashboard → Authentication → URL Configuration**.
2. Set **Site URL** to your primary live URL:
   - `https://your-app.vercel.app` (or `https://yourdomain.com` once connected)
3. Under **Redirect URLs**, add:
   - `https://your-app.vercel.app/**`
   - `https://yourdomain.com/**` (if using a custom domain)
   - `http://localhost:3000/**` (for local development)
4. Click **Save**.

---

## 6. Optional: Custom Domain & DNS Setup

1. In Vercel → **Project Settings → Domains**, enter your domain (e.g., `shehap.dev` or `www.shehap.dev`) and click **Add**.
2. In your domain registrar's DNS settings, add the records Vercel displays:
   - **Apex domain (`yourdomain.com`)**: `A` record `@` → `76.76.21.21`
   - **Subdomain (`www.yourdomain.com`)**: `CNAME` record `www` → `cname.vercel-dns.com`
3. Wait for DNS propagation and SSL verification (usually 5–30 minutes).
4. Update `NEXT_PUBLIC_SITE_URL` in Vercel to `https://yourdomain.com` and add `https://yourdomain.com/**` to Supabase Auth **Redirect URLs**.

---

## 7. How to Redeploy

- **Automatic**: Push new commits to `main` on GitHub — Vercel automatically builds and deploys.
- **Manual (after changing env vars)**:
  1. Go to Vercel → **Deployments**.
  2. Click the **`⋯`** menu on the latest deployment → **Redeploy**.

---

## 8. How to Roll Back

If a new deployment introduces an issue:

1. Go to Vercel → **Deployments**.
2. Find the last known working deployment.
3. Click **`⋯` → Instant Rollback** (or **Promote to Production**).
4. The previous build is restored immediately without waiting for a rebuild.
