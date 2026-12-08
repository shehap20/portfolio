# Shehap El-Din Hussein — Engineering Portfolio

Bilingual (English / Arabic RTL) engineering portfolio for **Shehap El-Din Hussein** (Autotronics Student & SolidWorks Designer, HIT Racing Team — Formula Student UK), featuring a Supabase-backed CMS, interactive 3D `.glb` model viewer, and contact workflow.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling & Motion**: Tailwind CSS v4, Framer Motion (`prefers-reduced-motion` aware)
- **i18n**: `next-intl` (`en` LTR & `ar` RTL)
- **Backend**: Supabase (Postgres, Auth, Storage, RLS)
- **Email & Analytics**: Resend, Vercel Analytics, Vercel Speed Insights

## Folder Structure

```text
src/
  app/
    [locale]/           # Public EN/AR pages, OG image, loading, error, not-found
    admin/              # Protected admin dashboard (/admin, /admin/login)
    actions/            # Server Actions (admin CRUD, contact form)
    robots.ts           # robots.txt
    sitemap.ts          # sitemap.xml
  components/           # UI primitives, layout, motion, sections, project gallery
  i18n/                 # next-intl routing & request config
  lib/                  # Supabase clients, auth guard, queries, SEO helpers
  messages/             # en.json & ar.json translations
  types/                # Strict Supabase Database types
supabase/
  migrations/           # SQL schema & RLS policies (run in order)
  seed.sql              # Idempotent initial seed data
docs/
  DEPLOYMENT.md         # Vercel + Supabase deployment & env checklist
  ADMIN-GUIDE.md        # How to manage projects, tools, messages, settings
  QA-CHECKLIST.md       # Pre-launch verification checklist
```

## Setup from Scratch

1. **Install dependencies**:

```powershell
pnpm install
```

2. **Configure environment variables** (copy `.env.example` to `.env.local` and fill in your Supabase & site values):

```powershell
Copy-Item .env.example .env.local
```

3. **Initialize Supabase**:
   - In your Supabase SQL Editor, run the SQL files in `supabase/migrations/` in filename order.
   - Then run `supabase/seed.sql` (safe to re-run; idempotent).
   - Create an admin user in **Supabase Auth → Users** and insert their `id` into `public.admin_users`.

4. **Start the development server**:

```powershell
pnpm dev
```

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start local development server |
| `pnpm build` | Create production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |

## Documentation

- [Deployment Guide](docs/DEPLOYMENT.md)
- [Admin Guide](docs/ADMIN-GUIDE.md)
- [Final QA Checklist](docs/QA-CHECKLIST.md)
