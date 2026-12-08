# Final Pre-Launch QA Checklist

Tick through every item on your live Vercel deployment before sharing the portfolio publicly.

---

## 1. Pages & Localization (EN / AR)
- [ ] `/en` loads cleanly with English copy, `dir="ltr"`, and `lang="en"`
- [ ] `/ar` loads cleanly with Arabic copy, `dir="rtl"`, and `lang="ar"`
- [ ] Language switcher preserves the current page/project when toggling between EN and AR
- [ ] All published project detail pages (`/en/projects/[slug]` and `/ar/projects/[slug]`) render gallery, specs, tools, and 3D viewer toggle
- [ ] RTL arrows, spacing, and card alignments look natural in Arabic

## 2. Responsive Layout & Themes
- [ ] Mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) have no horizontal overflow
- [ ] Mobile navigation drawer opens, closes on link click, and closes on `Escape`
- [ ] Dark theme and Light theme both have readable contrast across all sections

## 3. Contact Form End-to-End
- [ ] Empty or invalid fields show clear per-field errors
- [ ] Valid submission succeeds, resets the form, and saves the message in Supabase `messages`
- [ ] Message appears in `/admin/messages`
- [ ] (If `RESEND_API_KEY` is set) notification email arrives in inbox
- [ ] Double-clicking Submit does not send duplicate messages

## 4. Admin Dashboard
- [ ] Visiting `/admin` while signed out redirects to `/admin/login`
- [ ] Signing in with an `admin_users` account opens `/admin`
- [ ] Creating a test project (with image upload), publishing it, viewing it on `/en` and `/ar`, and deleting it works end-to-end
- [ ] Signing out works and blocks `/admin` access again

## 5. Error Pages, SEO & Crawling
- [ ] `/en/non-existent-route` and `/ar/non-existent-route` render the custom 404 page with a working Home button
- [ ] `/sitemap.xml` lists `/en`, `/ar`, and all published project URLs using your live `NEXT_PUBLIC_SITE_URL`
- [ ] `/robots.txt` disallows `/admin` and `/styleguide` and points to `/sitemap.xml`
- [ ] `view-source` on `/en` and `/en/projects/[slug]` shows canonical URL, `hreflang` alternates, OG tags, and JSON-LD (`Person` / `CreativeWork`)

## 6. Performance & Social Preview
- [ ] Chrome DevTools **Lighthouse (Mobile)** scores **90+** on Performance, Accessibility, Best Practices, and SEO
- [ ] Social share preview (e.g., [opengraph.xyz](https://www.opengraph.xyz) or LinkedIn Post Inspector) displays the generated red/charcoal OG image on `/en` and project thumbnails on project pages
- [ ] No console errors or hydration warnings in Chrome DevTools
