# SEO & GEO overhaul for www.ganges.world (Phases 0–6)

## Summary

This branch makes ganges.world easy for search engines and AI assistants to crawl, understand and cite, and adds the content and tracking to grow from it:

- **Technical SEO:** one canonical host (`https://www.ganges.world`), unique metadata and social images on every page, structured data, a correct sitemap and robots file, and faster image loading.
- **AI visibility (GEO):** `/llms.txt` and `/llms-full.txt`, short direct answers under question headings, a 24-question `/faq`, a 31-term `/glossary`, and a company-facts block.
- **Content:** a blog system with **62 guides** and 6 store pages (`/shop-india/*`).
- **Tracking:** GA4 events, UTM attribution, a weekly Search Console report and IndexNow.
- **Research and planning** in `seo/`: audit, keyword map (232 keywords), competitor research, a 12-week content calendar, trackers, and the owner TODO and checklist files.

No facts, prices, statistics or reviews were invented. Anything unconfirmed is left out of the site and listed in `seo/TODO.md`. `tsc`, `eslint` and `next build` all pass.

## Changes by phase

### Phase 0: Audit
- `seo/AUDIT.md`: full technical, content and AI-visibility audit with priorities and owner questions.
- Canonical host changed from `ganges-web.vercel.app` to `https://www.ganges.world` (`SITE_URL` in `src/lib/site-config.ts`).

### Phase 1: Technical SEO foundation
- **Metadata:** `buildMetadata()` in `src/lib/seo.ts` gives every page a unique title, description, canonical, Open Graph and Twitter card. Pages that were client components were split into thin server pages plus client UI components, so metadata actually renders.
- **Social images:** a dynamic OG image route at `/og` (1200×630), set explicitly on each page.
- **Structured data:** builders in `src/lib/schema.ts` for Organization, WebSite, WebPage, Service, HowTo, BreadcrumbList and FAQPage, rendered as JSON-LD `@graph`.
- **Sitemap and robots:** `src/lib/routes.ts` holds real `lastModified` dates. `robots.ts` explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others) and blocks `/api/`.
- **Country pages:** each of the 35 `/[slug]` pages now has unique metadata and JSON-LD; unknown slugs return 404 (`dynamicParams = false`).
- **Performance:**
  - Logos and images use `next/image`; the logo marquee renders on the server with named alt text.
  - The hero YouTube embed loads after the page does.
  - The parcel count renders on the server, so crawlers see it.
- **Accessibility:** aria labels, an `inert` mobile drawer, footer headings.
- **Footer:** new destinations column and a Haat link.
- **New 404 page:** helpful links and noindex.
- **Lint:** 98 errors fixed, so the lint gate now passes.

### Phase 2: GEO and answer-first content
- **One source for facts:** content modules in `src/content/` (FAQ, glossary, shipping, sourcing, marketplaces, prohibited items, comparisons) feed the pages, the JSON-LD and the llms files.
- **New pages:** `/faq` (24 answers with FAQPage markup) and `/glossary` (31 terms, DefinedTermSet markup).
- **Answer-first sections** on the home, how-it-works and sourcing pages: 40–60-word answers under question headings, comparison tables and FAQ blocks.
- **Company facts** on `/about`. The Organization schema now carries the legal name (JAY PARAS AGENCIES) and the street address.
- **`/llms.txt` and `/llms-full.txt`** are generated at build time from the content modules, so they never drift from the site.
- **Free storage** is now **20 days** everywhere (owner-confirmed).
- **Guide:** `seo/GEO-PLAYBOOK.md` covers off-site entity and citation work.

### Phase 3: Keyword and competitor research
- `seo/keywords.csv`: 232 keywords in 10 clusters, each with intent, one target URL, priority, estimated difficulty and volume, and status.
- `seo/COMPETITORS.md`: 16 competitors checked on their own websites, notes on who ranks for the main searches, and rules that stop our own pages competing for the same searches.

### Phase 4: Blog, guides and store pages
- **Blog system** (`src/lib/blog.ts`, `src/app/blog/*`):
  - Markdown posts with front matter.
  - Hub, post, category and tag pages (tag pages are noindex), plus an RSS feed.
  - Each post has a table of contents, reading time, breadcrumbs, related posts, share links and sign-up/WhatsApp CTAs.
  - BlogPosting, BreadcrumbList and FAQPage JSON-LD.
  - The build fails on malformed posts or broken internal links.
- **62 posts** (31 in the first pass, 31 more on 18 Dec 2026, which doubled the blog):
  - 5 complete guides
  - 23 country guides
  - Shipping and cost explainers
  - Shopping, gifting and sourcing/B2B guides
- **About the posts:**
  - The first 31 run about 1,100–1,540 words including their FAQs; the 31 added on 18 Dec run about 820–1,230.
  - 2026 customs changes are covered with official sources: US de minimis suspension, the EU €3 per-category duty, UK £135 relief removal, Dubai's AED 1,000 threshold and India's courier export reforms.
- **Store pages:** `/shop-india` plus 6 pages (Amazon India, Flipkart, Myntra, Nykaa, Meesho, AJIO), each with store-specific tips, restricted items, HowTo and FAQ markup.
- **Wiring:** "Blog" added to the header (Newsroom moved to the footer) and to the footer, sitemap and llms files.
- **Owner-confirmed wording:** Personal Shopper and store returns from the warehouse.
- `seo/FACT-CHECK.md`: per-page items for the owner to verify.
- **New dependencies:** `marked` and `gray-matter`.

### Phase 5: Tracking and reporting
- **Configuration:** GA4 ID, Search Console and Bing verification come from environment variables (`src/lib/analytics-config.ts`, `.env.example`). GA4 defaults to the existing ID.
- **Cross-domain measurement:** GA4 treats a visit that continues to `dashboard.ganges.world` as one session.
- **Click tracking:** one delegated tracker sends `sign_up_click`, `whatsapp_click`, `source_from_india_click` and `blog_cta_click`, with page and location. UTM first and last touch are saved and added to sign-up links.
- **Weekly report:** `npm run seo:report` (`scripts/seo-report.mts`) produces the Search Console report (top queries, gaining and losing pages, quick wins at positions 8–20), updates `seo/tracker.csv`, and can optionally check index status. It uses no new dependencies.
- **IndexNow:** `npm run seo:indexnow` (`scripts/indexnow.mts`) plus the key file in `public/`.
- **Docs:**
  - `seo/TRACKER.md` and `seo/tracker.csv` (85 URLs)
  - `seo/GEO-PROMPTS.md` (40 prompts plus a weekly log)
  - `seo/BING-CHECKLIST.md`
  - A README that replaces the default template

### Phase 6: Deliverables
- `seo/CONTENT-CALENDAR.md`: 12 weeks, 30 posts and 4 store pages, a list of pieces blocked on owner facts, and a refresh schedule.
- `seo/MANUAL-CHECKLIST.md`: launch, Search Console, Bing, GA4, listings, reviews, backlinks and socials.
- `seo/TODO.md`: every open decision, unverified fact and code TODO, with file locations.

## How it was tested
- `npx tsc --noEmit`, `npx eslint .` and `npx next build` pass. The build also validates all 62 posts and every internal link.
- On a local production server I checked:
  - Unique titles, canonicals and descriptions, and exactly one H1, on all page types.
  - The JSON-LD parses, and the FAQ markup matches the questions visible on each page.
  - Tag pages are noindex.
  - The sitemap has 90 URLs (no tag pages); RSS has one item per post; llms.txt is served as plain text.
  - Click tracking and UTM handling were tested in headless Edge: all four events fire, and UTM tags are added to dashboard links.
- I checked every external source link. Remaining 403/404 responses come from government sites that block automated requests (FDA, ATO, GS1 and others); they load in a browser.

## After merging (owner)
See `seo/MANUAL-CHECKLIST.md`. The most important steps:
1. Make `www.ganges.world` the primary domain and redirect `ganges.world` and `ganges-web.vercel.app` to it.
2. Set `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`, then submit the sitemap in Search Console and Bing.
3. Run `npm run seo:indexnow` once the deploy is live.
4. In GA4, mark the three key events and add the custom dimensions.
5. Work through `seo/TODO.md`, starting with savings %, delivery time, support hours and DDP/DAP.

## Notes
- `master` deploys were failing before this branch; that cause is outside these changes and should be checked before merging.
- The diff is large (≈160 files) mainly because of the lint fixes, the server/client page split and 62 new Markdown posts.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
