# Ganges website (www.ganges.world)

Next.js 16 (App Router) site for Ganges: shop Indian stores from abroad, parcel consolidation and worldwide shipping, and a sourcing agent in India.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (also validates every blog post)
npm run lint
npm run typecheck
```

Copy `.env.example` to `.env.local` if you need any of the optional variables below.

## Where things live

| What | Where |
|---|---|
| Site facts (name, address, WhatsApp, storage days…) | `src/lib/site-config.ts` |
| FAQ, glossary, shipping/sourcing content, store pages | `src/content/` |
| Blog posts (Markdown) | `src/content/blog/posts/`, see `src/content/blog/README.md` |
| SEO helpers (metadata, JSON-LD) | `src/lib/seo.ts`, `src/lib/schema.ts` |
| Sitemap, robots, llms.txt, RSS | `src/app/sitemap.ts`, `robots.ts`, `llms.txt/`, `llms-full.txt/`, `blog/rss.xml/` |
| SEO plans, keyword map, trackers | `seo/` |

Change a fact once in `src/content` or `site-config.ts`; pages, structured data and the llms files all update together.

## Analytics & Search Console

All optional, set as environment variables in the host (e.g. Vercel → Settings → Environment Variables) and read at build time:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 ID. Defaults to the existing `G-W0MEZZ4N1K`; `off` disables GA |
| `GOOGLE_SITE_VERIFICATION` | Search Console HTML-tag verification token |
| `BING_SITE_VERIFICATION` | Bing Webmaster Tools `msvalidate.01` token |

Google Analytics runs on `www.ganges.world` only. On localhost and preview deployments events stop at `window.dataLayer`, so you can check them in the browser console and nothing is counted.

| Event | Sent when |
|---|---|
| `generate_lead` | The sourcing form was delivered |
| `whatsapp_click`, `email_click`, `phone_click` | A visitor opens one of our contact routes ("share this guide" links don't count) |
| `sign_up_click` | A dashboard link is opened |
| `sign_up_blocked` | A dashboard link is clicked while the maintenance popup is on (`DASHBOARD_MAINTENANCE`) |
| `source_from_india_click`, `blog_cta_click` | A sourcing link, or a call to action in a blog post |
| `enquiry_form_start`, `enquiry_form_error` | The form is started, or fails (`error_type`) |

Every event carries `page_path`, `service` (`sourcing`, `b2b`, `proxy`, `support`, `general`), `cta_location` and `page_country`. Register these as custom dimensions in GA4, and mark `generate_lead`, `whatsapp_click`, `email_click`, `phone_click` and `sign_up_click` as **key events**. Never send anything a visitor typed. UTM parameters are carried through to dashboard sign-up links, and GA4 cross-domain measurement covers `dashboard.ganges.world`. Details: `seo/TRACKER.md`.

> Privacy: if you serve visitors in the EU/UK, add a cookie-consent banner and Google Consent Mode before relying on GA4 data there.

## Enquiry form

The form on `/sourcing` posts to `src/app/api/enquiry/route.ts`, which emails `support@ganges.world` through [Resend](https://resend.com). It appears only when the site is built with `RESEND_API_KEY`; see `.env.example`. Nothing is stored: if an email is not delivered, the visitor is told and can send the same details on WhatsApp.

## Search Console report

`npm run seo:report` writes a weekly report (top queries, pages gaining or losing clicks, quick wins at positions 8–20) to `seo/reports/` and refreshes metrics in `seo/tracker.csv`. Add `-- --inspect` to also check index status per URL.

One-time setup:

1. In [Google Cloud Console](https://console.cloud.google.com/), create a project (or use an existing one) and **enable the "Google Search Console API"**.
2. Create a **service account** (IAM & Admin → Service Accounts) and add a **JSON key**. Download it and keep it out of git.
3. In [Search Console](https://search.google.com/search-console) → Settings → **Users and permissions**, add the service account's email as a user (Restricted is enough).
4. Set `GSC_SERVICE_ACCOUNT_JSON=/path/to/key.json` (or put the JSON in `GSC_SERVICE_ACCOUNT_KEY` for CI) and `GSC_SITE_URL` (`sc-domain:ganges.world` for a domain property, or `https://www.ganges.world/` for a URL-prefix property).
5. Run `npm run seo:report`. Requires Node 22.6+ (scripts are TypeScript run directly by Node).

Without credentials the script prints these steps and exits without error.

## IndexNow (Bing and others)

After each deploy that adds or changes pages:

```bash
npm run seo:indexnow -- --since 2026-12-08   # URLs whose sitemap lastmod is on/after the date
npm run seo:indexnow                          # every URL in the live sitemap
npm run seo:indexnow -- --dry-run             # preview
```

The key file lives in `public/` and must be deployed first. See `seo/BING-CHECKLIST.md`.

## Deployment notes

- `master` deploys are currently failing; work happens on feature branches (SEO work: `seo-geo-overhaul`).
- The canonical host is `https://www.ganges.world` (`SITE_URL` in `src/lib/site-config.ts`).
