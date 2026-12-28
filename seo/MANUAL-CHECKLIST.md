# Manual steps for the owner

Things code can't do. Work top to bottom: sections A–C in launch week, the rest over the following weeks. Related: [TODO.md](TODO.md) (facts to confirm), [GEO-PLAYBOOK.md](GEO-PLAYBOOK.md) (off-site detail), [BING-CHECKLIST.md](BING-CHECKLIST.md), [TRACKER.md](TRACKER.md).

## A. Launch (day 1)

- [ ] Review the **preview deployment** of the `seo-geo-overhaul` branch: home, `/how-it-works`, `/sourcing`, `/faq`, `/glossary`, `/blog`, a blog post, `/shop-india/myntra`, a country page (`/usa`).
- [ ] Fix the cause of the failing **master** deploys (or point production at the branch), then **merge the PR**.
- [ ] In the hosting settings (e.g. Vercel → Domains): make **`www.ganges.world` the primary domain**, and add **308 redirects** from `ganges.world` and `ganges-web.vercel.app` to it.
- [ ] Set environment variables (see `.env.example`): `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`; keep or set `NEXT_PUBLIC_GA_MEASUREMENT_ID`. Redeploy.
- [ ] Check these load on the live site:
  - [ ] `https://www.ganges.world/sitemap.xml` (URLs start with www.ganges.world)
  - [ ] `https://www.ganges.world/robots.txt`
  - [ ] `https://www.ganges.world/llms.txt` and `/llms-full.txt`
  - [ ] `https://www.ganges.world/blog/rss.xml`
  - [ ] the IndexNow key file in `public/` (`https://www.ganges.world/<key>.txt`)

## B. Google Search Console (day 1–2)

- [ ] Add a **Domain property** for `ganges.world` (DNS verification covers www, non-www and subdomains), or a URL-prefix property for `https://www.ganges.world/` using the HTML-tag variable.
- [ ] **Submit the sitemap:** `https://www.ganges.world/sitemap.xml`.
- [ ] **URL Inspection → Request indexing** for: `/`, `/how-it-works`, `/sourcing`, `/faq`, `/blog`, `/shop-india`, and the 5 pillar guides.
- [ ] If `ganges-web.vercel.app` URLs appear in results, use **Removals** only after the redirect is live.
- [ ] After 1–2 weeks: **Pages** report: investigate "Crawled – currently not indexed" and "Duplicate" entries.
- [ ] Create the **service account** for the weekly report (README → "Search Console report") and run `npm run seo:report`.

## C. Bing and IndexNow (day 2)

- [ ] Follow [BING-CHECKLIST.md](BING-CHECKLIST.md): import from Search Console, submit the sitemap.
- [ ] Run `npm run seo:indexnow` once to submit every URL.

## D. Google Analytics 4 (week 1)

- [ ] Admin → Events: mark **`generate_lead`**, **`whatsapp_click`**, **`email_click`**, **`phone_click`** and **`sign_up_click`** as **key events**.
- [ ] Admin → Custom definitions: add event-scoped dimensions **`page_path`**, **`service`**, **`cta_location`**, **`page_country`**.
- [ ] Admin → Data streams → Configure tag settings → **Configure your domains**: add `ganges.world` and `dashboard.ganges.world`.
- [ ] Make sure the **dashboard** uses the same GA4 property, so sign-ups complete the journey.
- [ ] If you serve the EU/UK: add a **cookie-consent banner** with Consent Mode.
- [ ] Link GA4 to Search Console (Admin → Product links).

## E. Business listings (weeks 1–2)

Use the exact name, address, phone and description block from [GEO-PLAYBOOK.md](GEO-PLAYBOOK.md) §2 everywhere.

- [ ] **Google Business Profile**: only if you meet customers in person ([offsite-plan.md](offsite-plan.md), section 4)
- [ ] **Bing Places** (import from Google)
- [ ] **Apple Business Connect**
- [ ] **LinkedIn company page** (full About, website, Jaipur HQ, founded 2025)
- [ ] **Crunchbase**
- [ ] **IndiaMART** seller profile (for sourcing/B2B enquiries)
- [ ] **JustDial** and **Sulekha** (consistent NAP)
- [ ] **Trustpilot** business profile (claim it before customers review)

## F. Reviews (ongoing, start week 2)

- [ ] After each delivery, send **every** customer the same neutral Trustpilot invitation ([offsite-plan.md](offsite-plan.md), section 6).
- [ ] **Reply to every review**, good or bad, within a few days.
- [ ] Never pay for reviews, offer anything in exchange for one, or write them yourself.
- [ ] Once there are real, visible reviews on the site, ask the developer about adding review markup (only then).

## G. Backlinks and digital PR (weeks 2–12)

- [ ] Email the authors of "best package forwarders from India" articles with a short factual summary of Ganges; ask to be considered.
- [ ] Pitch a founder story to Indian startup press (YourStory, Inc42) and diaspora media, using only numbers you can prove.
- [ ] Offer genuinely useful guest articles (e.g. "How to source from Jaipur's block-print cluster") to trade, craft and diaspora sites, without paying for links.
- [ ] Share the customs guides with expat and NRI community moderators where they're genuinely useful.
- [ ] Partner pages: artisans and makers you work with may link to Ganges. Ask.
- [ ] Track new referring domains in Bing Webmaster Tools and Search Console → Links.

## H. Social profiles (week 1, then weekly)

- [ ] Update bios on Instagram, LinkedIn, X and Facebook with the one-line description and a link to www.ganges.world.
- [ ] Share 2–3 posts a week from the [content calendar](CONTENT-CALENDAR.md), with a short tip, not just a link.
- [ ] Record short **YouTube / Instagram videos**: warehouse tour, unboxing a consolidated parcel, a volumetric-weight demo. Put transcripts in descriptions.
- [ ] Answer questions on **Reddit/Quora/NRI groups** honestly, **disclosing that you work for Ganges**, and link to the matching guide.

## I. Weekly and monthly routine

- [ ] **Weekly:** `npm run seo:report` → act on the top 3 quick wins; publish the week's posts; `npm run seo:indexnow -- --since <date>`.
- [ ] **Monthly:** `npm run seo:report -- --inspect`; the 25 questions in [ai-visibility.md](ai-visibility.md); re-verify the competitor table; review GA4 key events by page.
- [ ] **Quarterly:** re-check customs rules in all country guides ([FACT-CHECK.md](FACT-CHECK.md)).

## J. Other codebases

- [ ] **dashboard.ganges.world:** add `noindex` or canonical tags to public pages that duplicate the main site (`/faq`, `/guide`, `/prohibited-items`, `/calculator`).
- [ ] **haatglobal.com:** link back to www.ganges.world in its footer/about page (a natural, relevant link between your own brands).
