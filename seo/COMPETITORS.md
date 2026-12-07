# Competitors and keyword research notes

*Researched 2026-12-08. Every competitor below was checked on its own website
that day. Search volume and difficulty in [keywords.csv](keywords.csv) are
**estimates** from SERP inspection (who ranks, how many strong pages compete).
No paid keyword tool was used. Replace the `volume_guess` column with Google
Search Console / Keyword Planner numbers once Phase 5 tracking is live.*

## 1. Competitor map

Legend: **Addr** = Indian address for shoppers abroad · **Cons** = parcel
consolidation · **Shop** = personal shopper / assisted purchase · **Pickup** =
personal parcel pickup in India · **B2B** = business freight or sourcing.
"—" means the site does not say so (not that they don't do it).

### Direct: India package forwarders (same model as Ganges)

| Brand | Site | Addr | Cons | Shop | Pickup | B2B | Based | Notes |
|---|---|---|---|---|---|---|---|---|
| Shoppre | shoppre.com | Yes | Yes | Yes | Yes (Bengaluru) | — | Bengaluru | Strongest SEO footprint: dominates "virtual Indian address", store-specific pages (`/amazon-india-shop-international-shipping`), large blog |
| ShipIndiasey | shipindiasey.com | Yes | Yes (free) | Yes ("Help me Shop") | Yes (anywhere in India) | Partial (seller service, sea freight) | **Jaipur** | Same city as Ganges: watch local and branded SERPs |
| Indiadel | indiadel.com | Yes | Yes ("bundle") | — | — | — | Pala, Kerala | |
| IndianMailBox | indianmailbox.com | Yes (India + US) | Yes | Yes ("Buy For Me") | — | Mentioned, no detail | US/India/UAE offices | Two-way (India and US addresses) |
| ForwardBuy | forwardbuy.com | Yes | Yes (free) | Yes ("Shop For Me") | — | — | Singapore-registered | |

### Indirect: courier and export platforms (people compare them for "ship from India to X")

| Brand | Site | What it is | Based |
|---|---|---|---|
| Shiprocket X / Shiprocket Connect | shiprocket.in/x/connect | Business export shipping (X); personal parcels with doorstep pickup, PAN and Aadhaar (Connect). No Indian address. | Delhi / Gurugram |
| ShipGlobal | shipglobal.in | Export shipping for sellers; also "Overseas Friends and Families" personal pickup | Offices in Delhi, Jaipur, Mumbai |
| Global India Express | globalindiaexpress.com | Personal and commercial courier, door-to-door pickup | Delhi |
| Bombino Express | bombinoexp.com | India–US courier since 1995, B2B freight | Mumbai / New Jersey |
| Xindus | xindus.net | B2B / cross-border exporter logistics (not for shoppers) | Gurugram & Jaipur |
| Carriers: DHL, FedEx, Aramex, India Post | — | Carriers Ganges itself may ship with; compare as a "courier vs consolidation" topic, not as rivals | — |

*Not verified:* Aramex Shop & Ship (shopandship.com timed out twice, so it's
unconfirmed whether it offers an India shopping address). iWishBag
(iwishbag.com) was checked but its addresses are in the USA/China/Japan/UK for
shipping **into** India, so it is not a direct competitor, though it publishes
"ship from India to USA" guides that compete for the same searches.

### Sourcing agents and B2B marketplaces

| Brand | Site | What it is | Based | Notes |
|---|---|---|---|---|
| Indian Sourcing Agent (Rajvansh Overseas) | indiansourcingagent.com | Sourcing/procurement agency: supplier search, QA, audits, export docs | Pune | Explicitly targets **low MOQ** for startups and SMEs; closest sourcing rival |
| Vanguard Sourcing | vanguard-sourcing.com | Buying agency + inspection: home textiles, apparel, hardgoods, décor | Noida | Founded 2025 |
| Source One | sourceoneltd.com | Long-established India/Asia sourcing company | — | Named in third-party "buying agents in India" lists* |
| SmallWorld | smallworldindia.com | India sourcing company | — | Named in lists* |
| India Sourcing Network | indiasourcing.net | Sourcing agent | — | Named in lists* |
| Swades Sourcing | swades-sourcing.com | Sourcing agent | — | Named in lists* |
| IndiaMART | indiamart.com | India's largest B2B marketplace (self-serve) | India | "Sourcing agent vs IndiaMART" is a natural comparison topic |
| TradeIndia | tradeindia.com | B2B marketplace | India | |

\*Listed on jingsourcing.com's "List of 8 Buying Agents in India". These sites were
named there but not individually opened. Verify before naming them in a post.
Global Sources (globalsources.com) returned HTTP 429 and is unverified.

## 2. What the SERPs show (manual checks, 2026-12-08)

- **"virtual Indian address" / "package forwarding India"**: Shoppre holds most
  of page one (homepage, guide, blog). Others: ShipIndiasey, Indiadel and
  aggregator lists (TechPP, Labnol), which are often about forwarding *into* India.
  → Ganges needs depth (the Phase 2 answer blocks plus Phase 4 store pages) and
  real reviews (GEO-PLAYBOOK) to compete.
- **"ship / courier from India to {country}"**: Shiprocket (city × country
  programmatic pages), DHL, ShipGlobal, Bombino, Easyship guides. Very
  competitive. Ganges's angle is *shop any Indian store + consolidate*, which
  couriers don't offer. Lead with that, not price.
- **"sourcing agent India"**: mostly directories (IndiaMART, Clutch) and
  Fiverr freelancers, with few dedicated service sites. **This is the most
  winnable head term**, because Ganges has a real service page and few strong
  competitors.
- **Store-specific ("Myntra international shipping", "buy from Amazon India
  ship to USA")**: Shoppre and iWishBag have dedicated pages. A specific,
  honest page per store can compete.
- **Festive (Diwali/Rakhi)**: gift retailers (FNP, IGP, Rakhi.com) and
  Shiprocket/Trackon. Seasonal; publish 8–12 weeks ahead.
- **Food/customs questions**: thin, generic answers. Good opportunity if posts
  cite official sources (CBP/USDA, UK HMRC, CBSA, Australian Border Force).

## 3. How to read keywords.csv

| Column | Values |
|---|---|
| `intent` | informational / commercial / transactional / navigational |
| `cluster` | Brand, Core: forwarding & address, Core: country, Core: country (guide), Core: marketplace, Sourcing / B2B, Diaspora & gifting, Competitor, Cost & how-to, Long-tail question |
| `target_url` | Existing page, or a planned URL (`/blog/...`, `/shop-india/...`) for Phase 4 |
| `priority` | P1 (do first), P2, P3 |
| `difficulty_guess` | Low / Medium / High: judgement from the SERP, **not** a tool score |
| `volume_guess` | low / medium / high (est.): relative guess, **not** measured |
| `status` | `live` (page exists and targets it) · `optimise` (page exists, needs more content) · `planned-blog` · `planned-page` · `owner-blocked` (needs a fact from you first) · `avoid` (deliberately not targeted) |

### Rules that keep pages from competing with each other

1. **One keyword → one URL.** Every keyword has exactly one target.
2. **Country:** `/usa` etc. owns "ship from India to USA" (transactional).
   `/blog/ship-from-india-to-usa-guide` owns the *rules and customs* questions
   and links up to `/usa`. Recommendation for Phase 4: keep the existing
   `/usa`-style URLs rather than adding `/ship-from-india-to/[country]`, which
   would duplicate already-indexed pages. Add unique per-country content to
   the existing template instead.
3. **Stores:** `/shop-india/[store]` owns "{store} international shipping".
   Blog "how to buy from {store}" posts would duplicate these, so Phase 4
   folds the marketplace how-tos into the store pages and only publishes a
   store page if it has store-specific content (payment and OTP issues,
   sizing, returns).
4. **Competitor "review" / "pricing" keywords are `avoid`.** A competitor
   writing reviews of rivals reads as biased, and their prices can't be
   stated reliably. Comparisons stay factual, cite each competitor's own page,
   and carry a date.

## 4. Owner-blocked keywords (18)

These need a fact from you before a page can rank honestly:

- Shipping cost per kg to each country, and delivery time (rate card, transit days).
- Personal Shopper details.
- Sourcing fee.
- Whether Blinkit/Zepto orders actually work (delivery-area question).
- Whether Ganges ships to **Israel** (brief mentions it; there is no `/israel` page).
- Whether Ganges offers **personal-parcel pickup** in India (competitors
  Shoppre, ShipIndiasey and Shiprocket Connect do; "send things from India" searches).
- Whether Ganges Haat delivers *within* India ("send gifts to India" searches).

## Sources

- Competitor sites checked: shoppre.com, shipindiasey.com, indiadel.com,
  indianmailbox.com, forwardbuy.com, shiprocket.in/x/connect, shipglobal.in,
  globalindiaexpress.com, bombinoexp.com, xindus.net, iwishbag.com,
  indiansourcingagent.com, vanguard-sourcing.com, indiamart.com, tradeindia.com
- Lists: jingsourcing.com/es/b-india-sourcing-agents; clutch.co/profile/indian-sourcing-agent; clutch.co/profile/vanguard-sourcing
- SERP checks via web search for the head terms named in §2.
