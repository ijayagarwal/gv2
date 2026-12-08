# Ganges SEO / GEO Audit — Phase 0

Audited: 7 December 2026, against branch `seo-geo-overhaul` (forked from `master` at `1e475d7`) and the live site https://www.ganges.world.
Method: source review of every route and component, a local production build (`next build`), `tsc --noEmit`, `eslint .`, and live HTTP checks with curl.

Severity: **P0** = broken or actively harmful now · **P1** = large ranking/AI-visibility loss · **P2** = worthwhile improvement · **P3** = polish.

---

## 1. Summary

The site has good raw material (clear services, a real WhatsApp/contact layer, 35 country pages, sourcing content) but search engines and AI crawlers currently see very little of it correctly:

| # | Finding | Severity |
|---|---|---|
| 1 | `metadataBase`, `og:url`, `og:image`, robots `Sitemap:` and **all 44 sitemap URLs** point to `ganges-web.vercel.app`, which now returns **404** | P0 |
| 2 | `/images/og-image.jpg` does not exist (404) — every social/AI link preview has a broken image | P0 |
| 3 | No canonical tag on any page (0 of 52 built pages) | P0 |
| 4 | 41 of 52 pages are client components with no own metadata → **the same title "Ganges \| India Goes Global" and the same description on 40+ pages** (all 35 country pages, About, How It Works, Newsroom, home) | P0 |
| 5 | Zero structured data (no JSON-LD of any type) | P1 |
| 6 | 35 country pages are copy-pasted files that differ only in the country name → thin/duplicate "doorway" pattern | P1 |
| 7 | `dashboard.ganges.world` is indexable, has a marketing title ("Ganges — Shop India, Ship Worldwide") and its own sitemap with `/faq`, `/guide`, `/prohibited-items`, `/calculator` — it competes with the marketing site | P1 |
| 8 | Homepage renders 96 marketplace `<img>` tags, all with `alt="Marketplace Logo"` (16 logos × 6) | P1 |
| 9 | Factual inconsistencies across pages (savings %, delivery days, support hours, country count) — bad for trust and for AI answers, which quote whichever version they find | P1 |
| 10 | No `llms.txt`, no FAQ/HowTo/Organization schema, no FAQ or glossary pages, no blog — almost nothing quotable for AI engines | P1 |
| 11 | Lint fails: **98 errors, 292 warnings** (pre-existing). Build and type-check pass. | P2 |
| 12 | No `next/image` anywhere; heavy hotlinked images; YouTube iframe hero; framer-motion on every page | P2 |

---

## 2. Live-site checks (curl, 7 Dec 2026)

| URL | Result | Note |
|---|---|---|
| `https://ganges.world` | 308 → `https://www.ganges.world/` | Good: www is the primary host |
| `http://ganges.world` | 308 → `https://ganges.world/` → 308 → www | Two hops. P3: make it a single hop in the Vercel domain settings |
| `https://www.ganges.world` | 200 | |
| `https://ganges-web.vercel.app` | **404** | Old preview domain, still referenced everywhere |
| `/robots.txt` | 200 | `Sitemap: https://ganges-web.vercel.app/sitemap.xml` (dead) |
| `/sitemap.xml` | 200 | 44 URLs, **all on the dead vercel.app host**; `lastModified` = build time on every URL |
| `/images/og-image.jpg` | **404** | |
| `/llms.txt` | 404 | Does not exist yet |
| `/does-not-exist` | 404 | Correct status, but default Next.js page (no navigation back into the site) |
| `/shop-from-india-to-usa` | 404 | See §6 — this route never worked |
| `https://dashboard.ganges.world` | 200, indexable | Title "Ganges — Shop India, Ship Worldwide"; no canonical |
| `https://dashboard.ganges.world/robots.txt` | Allows `/`, sitemap lists `/login`, `/register`, `/faq`, `/guide`, `/prohibited-items`, `/calculator` | Duplicates marketing-site topics |

---

## 3. Metadata, canonicals, social tags

**Root layout** ([src/app/layout.tsx](../src/app/layout.tsx))
- `metadataBase: new URL("https://ganges-web.vercel.app")` → every relative OG/Twitter URL resolves to a 404 host. **P0**
- `openGraph.url` hard-coded to the vercel.app host and inherited by every page. **P0**
- `openGraph.images` → `/images/og-image.jpg`, file missing (comment in code: "Needs to be added"). **P0**
- No `alternates.canonical`. **P0**
- Default title "Ganges | India Goes Global" (26 chars) has no service keyword. Description is 208 chars (truncated in SERPs). **P1**
- `keywords` meta: ignored by Google, harmless. Keep a short sensible list; no further effort. **P3**
- GA4 ID `G-W0MEZZ4N1K` is hard-coded in `<head>`; no Search Console / Bing verification tags. **P2**

**Per-page metadata**

| Route | Own metadata? | Rendered `<title>` |
|---|---|---|
| `/` | No | Ganges \| India Goes Global |
| `/how-it-works` | No (`"use client"`) | Ganges \| India Goes Global |
| `/sourcing` | Yes (via `sourcing/layout.tsx`) | Sourcing Agent in India \| Source & Custom-Make Any Product \| Ganges (78 chars, too long) |
| `/about` | No (`"use client"`) | Ganges \| India Goes Global |
| `/newsroom` | No (`"use client"`) | Ganges \| India Goes Global |
| `/privacy`, `/terms`, `/refund`, `/prohibited-items` | Yes | Titles include "\| Ganges" **and** the template appends "\| Ganges" again → "Privacy Policy \| Ganges \| Ganges". Descriptions are 50–80 chars. |
| 35 country pages (`/usa` … `/mauritius`) | No (`"use client"`) | Ganges \| India Goes Global — **identical on all 35** |
| `/maintenance` | No | Indexable; should be `noindex` |

Root cause: the App Router only reads `metadata` / `generateMetadata` from **server** components. Every page marked `"use client"` silently falls back to the root defaults. Fix pattern: keep each page's interactive UI in a client component and make `page.tsx` a thin server component that exports metadata.

**hreflang:** not needed. The site is a single English-language site; the country pages are different content, not translations, so `hreflang` between them would be incorrect.

---

## 4. Structured data

None found (0 `application/ld+json` blocks in the live homepage or any built page). Missing and appropriate:

- `Organization` (name, logo, url, `sameAs` for the 4 social profiles in the footer, `contactPoint` for WhatsApp + support@ganges.world, address Jaipur) — **P1**
- `WebSite` — P2
- `Service` × 4 (proxy shopping, parcel consolidation/forwarding, sourcing agent, bulk/B2B) — P1
- `FAQPage` — needs visible FAQ content first (none exists today) — P1
- `HowTo` for the 4-step process on `/how-it-works` and `/sourcing` — P2. Google no longer shows HowTo rich results, but it is still useful machine-readable structure for AI engines.
- `BreadcrumbList` on inner pages — P2
- `BlogPosting` — when the blog exists
- `Review` / `AggregateRating` — **do not add yet.** There are 5 testimonials on the homepage, all displayed with 5 stars, but no review source, dates or verification. Adding rating markup for self-hosted, unverifiable reviews risks a manual action. Needs owner confirmation (see §12).

---

## 5. robots.txt and sitemap

[src/app/robots.ts](../src/app/robots.ts)
- Sitemap points to the dead host. **P0**
- Disallows `/private/`, which does not exist. Harmless.
- No explicit AI-crawler rules. `User-agent: *` already allows them, but explicit `Allow` groups for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended, Applebot-Extended and CCBot make the intent clear. **P2**
- Should disallow `/api/` and `/maintenance`. P3

[src/app/sitemap.ts](../src/app/sitemap.ts)
- Wrong host on every URL. **P0**
- `lastModified = new Date()` at build time for every URL, so the date changes on every deploy even when the page did not. Search engines learn to ignore it. P2
- Will need blog posts, FAQ, glossary and marketplace pages added as they ship.

---

## 6. Routing, duplicates and 404s

- **`src/app/shop-from-india-to-[slug]/`** — Next.js does not support a dynamic segment inside part of a folder name. The build lists it as a literal static route `/shop-from-india-to-[slug]`, so `/shop-from-india-to-usa` 404s on the live site. It is a dead, unreachable copy of the country page. **Delete.** P2
- **`src/app/[slug]/page.tsx`** — catch-all that renders `CountryPageContent`, but `generateStaticParams` returns `[]` and every country already has an explicit folder, so it only ever serves 404s. It is a third copy of the country template ([src/components/country-page-content.tsx](../src/components/country-page-content.tsx)). Consolidate (see §7).
- **35 country folders** under `src/app/(countries)/` — diffing `/usa` and `/uk` shows only the name, flag and currency differ. Every page claims "3–6 days" and has identical copy. This is the classic thin/doorway pattern Google's spam policies call out. **P1**
- No custom `not-found.tsx`; the default 404 offers no way back into the site. P2
- `/maintenance` is publicly routable and indexable. P2
- `www` is canonical at the host level (non-www 308s to www). Good — canonicals and sitemap should use `https://www.ganges.world`.

---

## 7. Content and on-page

**Heading hierarchy**
- One `<h1>` per page everywhere. Good.
- Country pages: `h1` → `h2` sections → `h3` "We Ship Globally" / `h4` step titles. The `h4`s inside step cards contain "Step 01 <br/> Get Address", which reads oddly to machines. P3
- Homepage logo-section `h2` has a grammar error: "Shop from the thousands of store from India, without any hurdle". P2
- Homepage `h1` "Shop like you are in India." has no service keyword. The supporting paragraph has the keywords ("virtual Indian address", "consolidate", "sourcing agent in India"). Consider a keyword-bearing H1 or sub-headline. P2

**Answer-first / quotable content:** none of the pages contains a question-style heading with a direct answer, a definition, a comparison table or an FAQ block. These are the formats AI engines extract most. **P1**

**Facts that conflict across the site (must be resolved before they go into schema or llms.txt):**

| Claim | Where | Conflict |
|---|---|---|
| Shipping savings | "up to 80%" (notification bar, How It Works step 3, sourcing page); "60–80%" (How It Works benefits); "up to 90%" (homepage How It Works timeline); "save 80%" (country pages) | Pick one verified figure |
| Delivery time | "3–5 days" (How It Works step 4); "3–6 days" (country pages, benefits) | Pick one, ideally per region |
| Support hours | "8–23 IST" (How It Works); "Mon–Fri, 9am–6pm IST" (About); "Replies within a few hours, 7 days a week" (Sourcing) | Pick one |
| Countries served | "50+ countries" (homepage Trust section); 35 countries in `country-data.ts` | Confirm |
| Price claims | "Cheapest rates guaranteed" / "the cheapest international shipping rates in the market" | Unverifiable superlative; risky in ads/consumer law and invites AI engines to discount the page. Recommend softening |
| Scale claims | "500+ master artisans across 12 states", "3-step quality assurance", "197+ parcels delivered", "35 million-strong Indian diaspora", "Join thousands of global shoppers" | Need owner confirmation before they go into schema/llms.txt |
| Shipping rate | `shippingRate: "₹1400"` on every country in `country-data.ts` (not displayed) | Confirm whether this is a real starting price |

**Parcel counter:** "197+" is written into the DOM by JavaScript after the element scrolls into view; the server HTML contains an empty `<span>`. Crawlers and AI fetchers that don't run JS see "+ Parcels Delivered" with no number. P2

**Newsroom** ([src/app/newsroom/page.tsx](../src/app/newsroom/page.tsx), [src/app/api/news/route.ts](../src/app/api/news/route.ts)): articles are fetched client-side from `/api/news`, which proxies NewsAPI or falls back to hard-coded items in `src/lib/news-data.ts`. The server HTML therefore contains no articles. The fallback items make specific policy claims (e.g. "Budget 2026 abolishes ₹10 lakh cap on courier exports") with no source link, and third-party headlines are not Ganges content. Recommend: `noindex` the newsroom until it carries original Ganges updates, and source-link or remove the fallback claims. P2

**About page:** no founder names, no founding date, no legal entity, no registered address beyond "Jaipur, India". "Ganges Logistics Pvt Ltd" appears only on `/maintenance`. These are the facts that let search engines and AI build an entity for Ganges. **P1** (needs owner input)

---

## 8. Internal linking

- Header: 5 links (Home, How It Works, Sourcing, About, Newsroom). Footer: the same plus legal pages. Neither links to any country page, FAQ, glossary or guide (none exist yet besides countries).
- Country pages link to every other country ("Shop to USA" etc.) — good mesh, but nothing points *into* the country set from the header/footer.
- Footer "Contact" links to `/about` (no contact anchor). P3
- CTAs to `https://dashboard.ganges.world` use `next/link` for an external host. Works, but should be plain `<a>`. P3
- Recommendation: footer columns for "Ship to" (top countries + "All countries"), "Guides" (blog hub + pillars), "Help" (FAQ, glossary, prohibited items).

---

## 9. Images

- **No `next/image` usage anywhere**; every image is a raw `<img>` with no `width`/`height` → layout shift risk and no resizing/AVIF/WebP. P2
- Homepage marquee: 96 `<img>` (16 logos × 6 copies), all `alt="Marketplace Logo"`, none lazy-loaded. Fix: render each logo once with a real alt ("Amazon India", "Myntra", …) and mark the visual duplicates `aria-hidden` with empty alt. **P1**
- `pepperfry` logo is 90 KB for a ≤192 px display. P3
- Hotlinked third-party images: the Wikimedia India flag SVG (38 references), flagcdn country flags, two Unsplash photos at `w=1600–2071`, and the ElevenLabs badge. Each adds a third-party connection and none are optimised. Recommend self-hosting flags (tiny SVGs) and routing photos through `next/image`. P2
- `public/frames/` — 240 JPGs (7.8 MB) and `public/images/flags.jpeg` / `flags.jpg` are **not referenced anywhere** in `src/`. They aren't downloaded by visitors but bloat the repo and deploy. Recommend deleting after you confirm they aren't used elsewhere. P3
- Header logo alt "Ganges Logo" is fine; could be just "Ganges".

---

## 10. Performance / Core Web Vitals risks (from code; field data needs Search Console / PageSpeed)

- **Hero**: autoplaying, looping YouTube iframe mounted after hydration on every visit, including mobile. YouTube's player costs ~1 MB+ of JS and is the biggest main-thread and data cost on the page. Recommend a static poster image (`next/image` with `priority`) and loading the video only on desktop and after idle, or on click. P2
- **Everything is a client component** (41/52 routes `"use client"`), so the whole page tree hydrates and ships framer-motion. Moving static sections to server components cuts JS. P2
- **Hidden-until-animated LCP text**: country, About and How It Works H1s start at `opacity: 0` (framer-motion `initial`) and fade in after hydration, delaying LCP. P2
- Three CSS marquees run continuously (notification bar with 32 items, 2 logo rows). Low CLS risk (fixed heights) but constant paint work. Respect `prefers-reduced-motion`. P3
- Fonts: `next/font` (Inter, Playfair Display) — good. GA loads `afterInteractive` — fine.
- Header is `position: fixed` with a variable-height notification bar; page tops use hard-coded `pt-32` padding. Fine on desktop, check on narrow phones (bar text wraps → overlap). P3

---

## 11. Mobile usability and accessibility

- Viewport meta correct (`width=device-width`, max scale 5). Good.
- Mobile menu button and close button have no `aria-label`; drawer has no `aria-expanded`/focus trap. P2
- Testimonial carousel arrows and dots have no `aria-label`. P3
- Contrast: `text-white/40` and `text-white/20` text on navy (footer, maintenance) is likely below WCAG AA. P3

---

## 12. Owner decisions and facts needed (blocking for schema, llms.txt and content)

1. **Testimonials** — are the 5 homepage testimonials real customers who agreed to be quoted? Is there a public review source (Google Business Profile, Trustpilot)? Until confirmed: no `Review`/`AggregateRating` markup.
2. **Company facts** — legal entity name (is it "Ganges Logistics Pvt Ltd"?), founder names and roles, founding month/year (site says "late 2025"), registered address, GST/IEC if you want them shown.
3. **Numbers** — savings % (80 vs 90), delivery days (3–5 vs 3–6), support hours, number of countries served, parcels delivered (and as-of date), artisan network size, the ₹1400 rate.
4. **Pricing logic** — how shipping is priced (per 0.5 kg slab? volumetric divisor 5000?), consolidation/repacking fees, storage after 30 days, sourcing service fee. Needed for cost guides and llms-full.txt; I will not invent these.
5. **Conflicts found inside the legal pages (Phase 1):**
   - **Free storage:** `/refund` says "store their merchandise for up to **20 days** at no charge"; every marketing page says **30 days**. One of them must change.
   - **Legal entity:** `/terms` says "JAY PARAS AGENCIES is a sole proprietorship operating as Ganges, whose registered office is at Agra road, Jaipur"; `/maintenance` says "Ganges Logistics Pvt Ltd". `legalName` stays out of the schema until this is settled.
   - **Brand domain:** `/terms` and `/refund` call the company "Ganges.com" throughout; the site is ganges.world.
   - **Who may use the service:** `/terms` §3 says the website is "for commercial use only, and not for personal use" and that access ends if the member is a "consumer" under the Consumer Protection Act — but the marketing site sells to individual shoppers. Worth a review by whoever drafted the terms.
   - Pricing facts that *are* stated in `/refund` (usable in content once confirmed current): shipping is charged on the greater of actual or dimensional weight; insurance costs INR 120 per INR 6,000 of insured value; loss/damage claims take at least 8 weeks to review.
6. **Dashboard** — `dashboard.ganges.world` is a separate codebase (not in this repo). Its public pages should either be `noindex` or canonicalise to the matching www page. I can write the exact changes, but someone with that repo has to apply them.

---

## 13. Baseline quality gates (before any change)

| Check | Result |
|---|---|
| `next build` | Pass (52 routes) |
| `tsc --noEmit` | Pass |
| `eslint .` | **Fail — 98 errors, 292 warnings** (mostly `no-explicit-any`, `react/no-unescaped-entities`, unused imports, `no-img-element` warnings). Will be fixed as part of Phase 1 so the gate can pass. |

---

## Status after Phases 1–5 (2026-12-08)

- Technical findings in §§1–11 were addressed in Phase 1 (canonical host, per-page metadata, structured data, sitemap/robots, images, accessibility fixes, lint now passing).
- §12 decisions resolved by the owner: free storage = **20 days**; legal operator = **JAY PARAS AGENCIES**; Personal Shopper exists; store returns from the warehouse; volumetric divisor 5,000.
- Everything still open is consolidated in [TODO.md](TODO.md); manual launch steps are in [MANUAL-CHECKLIST.md](MANUAL-CHECKLIST.md).
