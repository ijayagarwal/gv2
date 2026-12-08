# Owner TODO list: everything to confirm or decide

*Generated 2026-12-08 at the end of the SEO overhaul (Phases 0–5). Nothing below has been published as fact; each item is either left out of the site or marked as an estimate until you confirm it. When you resolve one, tell the developer (or edit the file named), then tick it here.*

Already confirmed by you: 20 days free storage · JAY PARAS AGENCIES (sole proprietorship) as operator · Personal Shopper service exists · store returns from the warehouse before shipping · 5,000 volumetric divisor.

## 1. Business facts and decisions (highest impact)

These unlock new pages, FAQ answers and AI-assistant answers. Each has a ready-to-write piece in [CONTENT-CALENDAR.md](CONTENT-CALENDAR.md) → "Blocked".

- [ ] **Consolidation savings:** pick one honest figure (the site says 60–80%, "up to 80%" and "up to 90%"). The banner and the sourcing assurance still say "up to 80%". Where: `src/components/notification-bar.tsx`, `src/content/sourcing.ts`, how-it-works copy.
- [ ] **Delivery time:** 3–5 or 3–6 working days, and for which destinations/services.
- [ ] **Support hours:** one version (the site says 8:00–23:00 IST, Mon–Fri 9–6 IST, "7 days a week" and "24/7"). The "24/7" claim is on `/prohibited-items`.
- [ ] **Who pays duties:** DDP (Ganges prepays) or DAP (customer pays on delivery), per destination if it differs.
- [ ] **Storage fee after the 20 free days** (per box per day).
- [ ] **Personal Shopper fee** (service confirmed; price not published).
- [ ] **Sourcing service fee** (commission %, flat fee, or quote-based).
- [ ] **Shipping rate card** or calculator figures for 1–10 kg to the top 5 countries.
- [ ] **"50+ countries"** claim vs the 35 country pages: which is right?
- [ ] **"Most affordable rates" / "cheapest"** claim on How It Works: keep only if you can substantiate it; otherwise soften.
- [ ] **Parcels delivered:** current figure (site shows 197) and the date it was counted. `src/lib/site-config.ts:52`
- [ ] **Founding month** (site says "late 2025"). `src/lib/site-config.ts:45`
- [ ] **Founder names and roles**, if you want them public (helps E-E-A-T on /about). `src/components/content/company-facts.tsx:17`
- [ ] **Testimonials:** are the 5 homepage testimonials real customers who agreed to be quoted? Until then, no review star markup.
- [ ] **Israel:** does Ganges ship there? (Your brief mentions it; there's no page.)
- [ ] **Home pickup in India** for personal parcels: offered or not?
- [ ] **Blinkit / Zepto:** do quick-commerce orders reach the warehouse?

## 2. Legal pages (needs whoever drafted the terms)

- [ ] `/terms` and `/refund` call the company **"Ganges.com"** throughout; the brand and domain are Ganges / ganges.world.
- [ ] `/terms` §3 says the site is **"for commercial use only, not personal use"** and excludes "consumers", which contradicts selling to individual shoppers.
- [ ] Late-payment clause in `/refund` references a fee schedule that isn't published.

## 3. Technical items in this repo

- [ ] **Newsroom:** pulls third-party news client-side, so it has little original content. Recommendation: `noindex` until it carries Ganges' own updates. `src/app/newsroom/page.tsx:11`
- [ ] **Unused assets:** `public/frames/` (≈7.8 MB) and an unused flags image; delete if nothing else uses them.
- [ ] **4 more store pages** (FirstCry, Pepperfry, JioMart, Purplle): scheduled in the content calendar.

## 4. Outside this repo

- [ ] **Master deploys fail**: find and fix the cause before merging, or deploy from the branch.
- [ ] **ganges-web.vercel.app** is still the URL in the live sitemap and may be indexed. After merging, add a 308 redirect from the vercel.app domain (and the bare `ganges.world`) to `https://www.ganges.world` in the hosting settings.
- [ ] **dashboard.ganges.world** (separate codebase) has public pages that duplicate site content (`/faq`, `/guide`, `/prohibited-items`, `/calculator`). Add `noindex` or canonical tags pointing to the matching www page.
- [ ] **Cookie consent** for EU/UK visitors (GA4 Consent Mode).

## 5. Per-page fact checks (43 open)

From [FACT-CHECK.md](FACT-CHECK.md): mostly 2026 customs details that changed recently or where sources disagree. The pages already hedge these and link official sources; confirming them lets us state them plainly.

**/blog/best-package-forwarding-services-india**
- [ ] Re-verify every competitor row against their site before each update (last checked 2026-12-08)
- [ ] Ganges row: confirm wording for assisted purchase ('Ask on WhatsApp') and that home pickup is not offered

**/blog/customs-duties-indian-goods-by-country**
- [ ] US: current duty treatment of Indian goods (IEEPA tariffs ended Feb 2026; a Section 301 action reportedly applies from July 2026; verify against CBP/USTR)
- [ ] UAE: whether 5% VAT applies to shipments under AED 1,000 (sources conflict)
- [ ] UK £39 gift allowance and Canada CAD 60 gift allowance (not confirmed in research)

**/blog/proxy-shopping-india-guide**
- [ ] UPI for NRIs: which countries' mobile numbers are supported in Dec 2026
- [ ] Ganges Personal Shopper / assisted purchase: confirm scope and pricing before promoting

**/blog/ship-from-india-to-australia-guide**
- [ ] Fresh curry leaves restriction (Murraya koenigii) and ghee rules in BICON

**/blog/ship-from-india-to-canada-guide**
- [ ] Canada gift allowance (often cited as CAD 60) was not confirmed in research; omitted
- [ ] Verify CFIA AIRS URL

**/blog/ship-from-india-to-germany-guide**
- [ ] Verify Zoll URL
- [ ] EU personal import ban on meat/dairy applies to parcels from India (Regulation (EU) 2019/2122)

**/blog/ship-from-india-to-italy-guide**
- [ ] Italian reduced IVA rates for books (4%) and foods (4/10%): kept generic in text

**/blog/ship-from-india-to-new-zealand-guide**
- [ ] Exact levy amounts (reported as NZ$2.21 combined for air imports) and who bears them
- [ ] Verify MPI URL

**/blog/ship-from-india-to-saudi-arabia-guide**
- [ ] Standard Saudi duty rate (5% general; many goods higher)
- [ ] SAR 15 e-store fee still current

**/blog/ship-from-india-to-singapore-guide**
- [ ] SFA rules for personal food imports by post/courier
- [ ] Verify Singapore Customs buying-from-overseas URL

**/blog/ship-from-india-to-uae-guide**
- [ ] VAT treatment below AED 1,000 (sources conflict)
- [ ] Poppy seeds and specific controlled medicines lists

**/blog/ship-from-india-to-uk-guide**
- [ ] Whether the GB meat/dairy personal-import ban applies identically to postal/courier parcels
- [ ] Status of the UK–India trade agreement (CETA) tariff reductions for consumer goods in Dec 2026

**/blog/ship-from-india-to-usa-guide**
- [ ] Current US duty on Indian goods (Section 301 / other tariffs after the Feb 2026 IEEPA ruling)
- [ ] Replace the news source with a CBP primary source for the de minimis suspension

**/blog/ship-spices-food-from-india-rules**
- [ ] US: ghee / dairy treatment for personal shipments from India (USDA APHIS)
- [ ] Re-verify all agency URLs

**/blog/shipping-from-india-guide**
- [ ] US de minimis status and current duty on Indian goods (changed repeatedly in 2025–2026)
- [ ] India courier export reforms of 31 March 2026: confirm they also cover personal shipments

**/blog/sourcing-agent-vs-indiamart**
- [ ] IndiaMART TrustSEAL / verification features: re-check before updates

**/shop-india/amazon-india**
- [ ] Great Indian Festival / Prime Day timing
- [ ] Whether Ganges offers assisted purchase when a foreign card fails (Personal Shopper details)

**/shop-india/flipkart**
- [ ] Flipkart login/OTP behaviour for non-Indian numbers
- [ ] Big Billion Days timing
- [ ] Personal Shopper details

**/shop-india/myntra**
- [ ] EORS frequency
- [ ] Whether Ganges can process store returns from the warehouse

**/shop-india/nykaa**
- [ ] Pink Friday sale timing
- [ ] Does Nykaa offer any international delivery directly

**/shop-india/meesho**
- [ ] Meesho online payment availability for international cards
- [ ] Whether Ganges accepts COD parcels (assumed no)

**/shop-india/ajio**
- [ ] Whether AJIO offers any direct international delivery
- [ ] Store return handling at Ganges warehouse
