# Keyword map (Phase 3, 28 December 2026)

One page owns each search intent. The full list of 259 keywords is in [keywords.csv](keywords.csv); this file explains who owns what and what to do with weak pages.

**No Search Console data was available.** Volumes and difficulty in the CSV are estimates. Check every recommendation below against real impressions before acting.

## 1. Which page owns which intent

| Intent | Owner | Must not compete |
|---|---|---|
| Hire a sourcing agent in India, sourcing fee, bulk or custom orders | `/sourcing` | `/blog/sourcing-agent-india-guide` |
| Learn what a sourcing agent does and how to choose one | `/blog/sourcing-agent-india-guide` | `/sourcing` |
| Sourcing agent or IndiaMART | `/blog/sourcing-agent-vs-indiamart` | the guide above |
| Get an Indian address, forwarding, consolidation | `/how-it-works` | `/`, `/blog/shipping-from-india-guide` |
| Learn how proxy shopping works | `/blog/proxy-shopping-india-guide` | `/how-it-works` |
| Learn how international shipping from India works | `/blog/shipping-from-india-guide` | `/how-it-works` |
| Ship, shop or source from India to one country | `/<country>` | the country guide |
| Customs, tax and restricted items for one country | `/blog/ship-from-india-to-<country>-guide` | `/<country>` |
| Compare customs rules between countries | `/blog/customs-duties-indian-goods-by-country` | single-country guides |
| Buy from one Indian store from abroad | `/shop-india/<store>` | `/blog/proxy-shopping-india-guide` |
| Compare forwarding companies | `/blog/best-package-forwarding-services-india` | `/how-it-works` |
| Define a shipping term | `/glossary` | posts with worked examples |
| Brand searches | `/` | dashboard homepage (separate codebase) |

## 2. The five priority countries

| Country | Page (sells) | Guide (explains) | Sourcing angle on the page |
|---|---|---|---|
| USA | `/usa`: ship from india to usa, wholesale from india to usa | customs rules, de minimis | Shop and brand stock, weddings |
| UK | `/uk`: ship from india to uk | £135 rule, VAT, food | Boutiques, interiors, family parcels |
| UAE | `/uae`: ship from india to uae | AED 1,000 limit, VAT, medicines | Corporate gifts, hotels, festivals |
| Canada | `/canada`: ship from india to canada | GST/HST, CFIA food rules | Combined parcels, community orders |
| Australia | `/australia`: ship from india to australia | GST, biosecurity | Fashion labels, homewares |

Each page links to its guide, and each guide links back to its page. `/usa` and its guide share under 1% of their four-word phrases, so their text does not overlap.

## 3. Changes made in keywords.csv

- "wholesale from india to usa" moved from the general guide to `/usa`.
- "sourcing agent fees india" moved to `/sourcing`, where the fee is published.
- "what does a sourcing agent do" moved to the guide.
- "volumetric weight calculation" moved from the glossary to the post with examples.
- Two Israel keywords pointed to a page that does not exist. They now have no target.
- Delivery-time questions for the five countries are now answered on the pages.

"How much does it cost to ship 5 kg" stays blocked until there is a confirmed rate card.

## 4. Weak pages: recommendations only

Nothing has been removed, redirected or hidden.

| Pages | Why they are weak | Recommendation |
|---|---|---|
| `/newsroom` | Mostly other publishers' news | Done on 29 December 2026: `noindex`, still open to visitors |
| Thailand, South Korea, Denmark, Norway, Sri Lanka, Nigeria, Brazil, Hong Kong, Philippines, Maldives, Seychelles, Mauritius | Shared template, no guide | Keep for now. After 3 months of Search Console data, `noindex` those with no impressions and no enquiries |
| Japan, South Africa, Brazil, Nigeria, Seychelles, Mauritius | `/prohibited-items` says these need a customs broker, but the pages do not | Add a broker note once the owner confirms the list |
| The other 18 country pages with a guide | Shared template; now link to their guide | Add own content one at a time, only where Search Console shows demand |
| Seasonal posts: Holi, Pongal, Republic Day, Ramadan and Eid | Useful for a few weeks a year | Keep. Review each before its season |
| `/shop-india/blinkit`, `zepto`, `firstcry`, `jiomart`, `pepperfry`, `purplle` | Keywords exist but the pages do not | Do not build them until the owner confirms Ganges can receive these orders |

**Merges:** none recommended now. Watch these pairs in Search Console, and merge only if both appear for the same searches:

- `/how-it-works` and `/blog/shipping-from-india-guide`
- `/blog/indian-ethnic-wear-abroad` and `/blog/indian-wedding-shopping-from-abroad`
- `/blog/how-international-shipping-from-india-is-priced` and `/blog/volumetric-weight-explained`

## 5. Conflicts for the owner to settle

| Page | Says | `/prohibited-items` says |
|---|---|---|
| `/blog/sourcing-furniture-jodhpur` | Fixed on 29 December 2026: says Ganges does not ship furniture | "Bulk Furniture" is prohibited |
| `/blog/gold-silver-jewellery-from-india-rules` | Fixed on 29 December 2026: says Ganges does not ship gold, silver or plated items | Gold, silver and plated products are prohibited |
| Country guides (USA, UK, Canada, Australia) | Coffee, rice or lentils are allowed by customs | Ganges does not ship them |

The third conflict is handled: all 23 country guides now tell readers to check the Ganges list first. The first two need a decision, because sourcing by freight may follow different rules from parcels.

## 6. Customs sources behind the country pages

Opened on 28 December 2026 unless noted.

| Country | Source | Status |
|---|---|---|
| USA | CBP release of 24 June 2026; Federal Register 2026-12670 (summary read through its official API) | Official |
| UK | GOV.UK, tax and duty on goods sent from abroad | Official |
| Canada | CBSA, goods by mail (page dated 25 November 2025) | Official, mail only. The CBSA courier page with the same CAN$20 limit is marked archived |
| Australia | Australian Border Force, buying online and GST on low value goods | Official |
| UAE | WORLDEF news report on Dubai Customs Notice 16/2026 | **Not official.** The Dubai Customs PDF could not be opened, so the page says "is reported to" |

For Phase 4: the UAE guide states the AED 1,000 exemption for the whole UAE, but the notice comes from Dubai Customs only. The USA guide can now use the CBP and Federal Register sources above.
