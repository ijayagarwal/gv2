# GEO Playbook — getting Ganges cited by AI assistants

*Last updated: 2026-12-08. Owner: Ganges team. Companion to [AUDIT.md](AUDIT.md).*

AI assistants (ChatGPT, Claude, Perplexity, Gemini, Google AI Overviews, Copilot)
answer from two sources: what they can **crawl** on ganges.world, and what the
rest of the web **says about** Ganges. Phase 2 covered the first. This playbook
covers the second: work that happens off the website and that code can't do.

---

## 1. What is already done on the site (Phase 2)

| Item | Where | Why it matters |
|---|---|---|
| AI crawlers explicitly allowed | `src/app/robots.ts` | GPTBot, ClaudeBot, PerplexityBot, Google-Extended etc. may read the site |
| `/llms.txt` and `/llms-full.txt` | `src/lib/llms.ts` | One-file summaries of every fact, generated at build time from the same content as the pages |
| Answer-first blocks | Home, How It Works, Sourcing | Each starts with a 40–60 word direct answer under a question heading, which is the shape assistants quote |
| `/faq` (23 answers) and `/glossary` (~31 terms) | `src/content/faqs.ts`, `glossary.ts` | Standalone, quotable definitions; FAQPage and DefinedTermSet markup |
| Entity facts | `/about#company-facts`, Organization JSON-LD | Legal name, address, founding period, services and profiles stated once, consistently |
| "Last updated" dates | FAQ, glossary, sitemap `lastmod` | Freshness signal |

**Rule:** every fact lives in `src/content/*` or `src/lib/site-config.ts`.
Change it there and the pages, JSON-LD and llms files all update together.

## 2. The entity: say the same thing everywhere

Assistants trust facts that match across many independent sources. Use this
block **word for word** on every profile below (NAP = name, address, phone).

```
Name:        Ganges
Legal name:  JAY PARAS AGENCIES (sole proprietorship)
Offices:     Jaipur and Delhi, India
Address:     Agra Road, Jaipur, Rajasthan, India (registered office)      ← TODO(owner): full street address + PIN if you want it public
Phone:       +91 82098 93843 (also WhatsApp)
Email:       support@ganges.world
Website:     https://www.ganges.world
Founded:     late 2025                                ← TODO(owner): exact month
Category:    Package forwarding service / Shipping service / Sourcing agent
Short bio:   Ganges is an India-to-world shopping and sourcing service based in Jaipur and Delhi.
             Get a free Indian address, shop any Indian store, and we consolidate and
             ship your parcels worldwide. We also source custom and bulk products
             from Indian makers.
```

Do **not** publish on any profile until the owner has settled these
(they appear inconsistently on the site today; see AUDIT.md §12):
savings %, delivery days, support hours, "50+ countries", pricing.

## 3. Checklist (in priority order)

### Tier 1: this month (high impact, free)

- [ ] **Google Business Profile**: category "Shipping service" (secondary: "Courier service", "Sourcing agent" if offered). Use the NAP block exactly. A service-area business is fine if you don't want walk-ins at the address. Add photos of the real warehouse and packing.
- [ ] **Bing Places for Business**: import from Google Business Profile. Copilot and ChatGPT search lean on Bing's index.
- [ ] **Apple Business Connect**: same NAP; feeds Siri and Apple Maps.
- [ ] **Google Search Console + Bing Webmaster Tools**: verify, submit `sitemap.xml` (set up in Phase 5).
- [ ] **LinkedIn company page**: fill in the About section with the short bio, website, industry "Transportation, Logistics, Supply Chain", HQ Jaipur, founded 2025.
- [ ] **Instagram / X / Facebook bios**: same one-line description and website link. Pin a post that explains the service.
- [ ] **Reviews from real customers**: ask customers whose parcels were delivered to review on **Google** (and optionally **Trustpilot**). Send a direct link after delivery. Never pay for reviews or write them yourselves. (G2 and Capterra are software review sites and a poor fit.)

### Tier 2: next 1–3 months

- [ ] **Crunchbase**: free company profile with the same facts.
- [ ] **Product Hunt**: launch the dashboard / free Indian address as a product (only once onboarding is smooth).
- [ ] **Indian startup and SME directories**: IndiaMART seller profile (for sourcing), Startup India (if registered), JustDial and Sulekha listings with consistent NAP.
- [ ] **Package-forwarder comparison lists**: many "best package forwarders from India" articles exist. Email the authors with a factual summary and ask to be considered. Don't pay for placement without a "sponsored" label.
- [ ] **Diaspora communities**: Reddit (r/ABCDesis, r/NRI, r/IndiansInUSA, r/indianfashionaddicts, city expat subs), Quora, Facebook NRI groups, expat forums. **Answer real questions honestly and disclose that you work for Ganges** every time. Link to the relevant `/faq` or `/glossary` answer rather than the homepage. Read each community's self-promotion rules first.
- [ ] **YouTube**: short real videos, e.g. "unboxing a consolidated parcel from India", "how volumetric weight works", warehouse tour. Put the transcript in the description. YouTube is heavily cited by Google AI Overviews and Perplexity.

### Tier 3: once there is a track record

- [ ] **Digital PR**: pitch Indian startup press (YourStory, Inc42, Entrackr) and diaspora media (India Abroad, Indian Express NRI section, Gulf News India pages) with a real story: founding, parcels shipped, the artisans behind Haat. Use only numbers you can prove.
- [ ] **Data-driven content**: publish anonymised, real data (e.g. "most-shipped Indian brands to the UK this quarter"). Original data earns citations.
- [ ] **Wikidata**: create an item only once at least two independent, reliable sources (press coverage, not directories) describe Ganges. Keep it to verifiable facts with references. Expect deletion otherwise.
- [ ] **Wikipedia**: not yet. It needs significant independent coverage (notability). Never write your own article.

## 4. Things that hurt (don't)

- Fake or incentivised reviews, review swaps, or Review/AggregateRating schema without real visible reviews.
- Undisclosed self-promotion on Reddit or Quora (accounts get banned and threads get flagged).
- Buying links, link exchanges, guest posts written only for links, PBNs.
- Spinning or copying competitors' content; AI-generated pages with no unique facts.
- Inconsistent facts across profiles (different phone numbers, founding dates or "X countries").

## 5. Measuring it

Covered in Phase 5 (`seo/GEO-PROMPTS.md`, `seo/TRACKER.md`). In short: each
month, ask a fixed list of buyer questions ("best way to ship from India to
the UK", "sourcing agent in Jaipur", "virtual Indian address for Myntra") in
ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews. Record whether
Ganges is mentioned or cited and which URL is cited. Watch referral traffic
from `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`
in GA4.

## 6. Owner TODOs that unblock more GEO content

Each of these, once confirmed, becomes a new FAQ answer (see `OPEN_QUESTIONS`
in `src/content/faqs.ts`):

1. Typical delivery time (3–5 or 3–6 working days, and to which countries).
2. Consolidation savings: one honest figure, ideally with a worked example.
3. Who pays import duty and tax (DDP or DAP), per country if it differs.
4. Storage fee after the 20 free days.
5. Sourcing service fee (commission or flat).
6. Support hours (one version).
7. Founder name(s) and founding month, for /about and the Organization schema.
8. Whether the testimonials on the home page are real customers who agreed to be quoted.
