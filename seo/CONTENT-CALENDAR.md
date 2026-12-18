# Content calendar: 12 weeks after launch

> **Status (18 Dec 2026):** at the owner's request, all 30 planned posts below were written and published at once (plus one extra: "Buying Indian kitchenware from abroad"), doubling the blog from 31 to 62 guides. The 4 store pages, the blocked pieces and the refresh schedule are still open. Use the weekly slots for **store pages, refreshes, and promoting the published posts** on social channels (2–3 a week).

*Week 1 starts Monday 14 December 2026 (assumes the SEO branch is merged and deployed the week before). 31 guides and 6 store pages are already live; this plan adds **30 posts** (2–3 per week) plus 4 store pages, filling gaps in [keywords.csv](keywords.csv).*

**Rules for every piece** (see `src/content/blog/README.md`): answer-first intro, question-style H2s, 3–5 internal links including one to the pillar, an FAQ section, official sources for any rule or duty, `factCheck` notes for anything the owner must confirm, and 1,200+ words of real help. After publishing and deploying, run `npm run seo:indexnow -- --since <date>` and add the URL to [tracker.csv](tracker.csv).

Pillar abbreviations for the "Links up to" column: **SHIP** = `/blog/shipping-from-india-guide`, **CUSTOMS** = `/blog/customs-duties-indian-goods-by-country`, **PROXY** = `/blog/proxy-shopping-india-guide`, **SOURCE** = `/blog/sourcing-agent-india-guide`, **CRAFT** = `/blog/buying-handicrafts-textiles-from-india`.

## Plan (all posts published 18 Dec 2026; store pages still to do)

| Wk | Publish | Title (working) | Slug | Category | Target keyword | Links up to | Notes / facts needed |
|---|---|---|---|---|---|---|---|
| 1 | Mon 14 Dec | Shipping from India to France: TVA, the €3 duty and food rules | ship-from-india-to-france-guide | Country guides | ship from india to france | CUSTOMS, /france | EU rules as Germany/Italy; French TVA rates; La Poste vs couriers |
| 1 | Wed 16 Dec | Buying Pashmina and Indian Shawls Online from Abroad (and What's Banned) | indian-shawls-pashmina-from-abroad | Shopping Indian stores | buy pashmina shawl from india | PROXY | Shahtoosh is banned (wildlife law); cite source; winter seasonal |
| 1 | Fri 18 Dec | Shipping from India to the Netherlands | ship-from-india-to-netherlands-guide | Country guides | ship from india to netherlands | CUSTOMS, /netherlands | EU rules; PostNL handling fee practice (verify) |
| 2 | Mon 21 Dec | How to Buy Indian Books Online and Ship Them Abroad | buy-indian-books-ship-abroad | Shopping Indian stores | buy indian books online international shipping | PROXY, /shop-india/amazon-india | Books are dense: actual-weight pricing; zero/low VAT in UK/EU (cite) |
| 2 | Wed 23 Dec | Shipping from India to Ireland | ship-from-india-to-ireland-guide | Country guides | ship from india to ireland | CUSTOMS, /ireland | EU rules; Irish VAT 23% (verify); An Post fee |
| 3 | Mon 28 Dec | Republic Day Sales: What to Buy from Indian Stores and How to Ship It | republic-day-sale-shopping-from-abroad | Shopping Indian stores | republic day sale international shipping | PROXY | Publish ≥3 weeks before 26 Jan; no sale-price claims |
| 3 | Wed 30 Dec | Shipping from India to Qatar | ship-from-india-to-qatar-guide | Country guides | ship from india to qatar | CUSTOMS, /qatar | GCC thresholds; Qatar rules on medicines (verify) |
| 3 | — | **Store page:** FirstCry | /shop-india/firstcry | Store page | firstcry international shipping | PROXY | Add to `stores.ts` + `slugs.ts`; kids' product safety notes |
| 4 | Mon 4 Jan | Pongal and Makar Sankranti Gifts to Send Abroad | pongal-sankranti-gifts-abroad | Gifting & festivals | send pongal gifts abroad | /blog/send-diwali-gifts-from-india | Mid-January festival; food rules (jaggery, sesame) per country |
| 4 | Wed 6 Jan | Shipping from India to Kuwait | ship-from-india-to-kuwait-guide | Country guides | ship from india to kuwait | CUSTOMS, /kuwait | GCC rules; verify Kuwait threshold |
| 4 | Fri 8 Jan | Sourcing Block-Printed Textiles from Jaipur: A Buyer's Guide | sourcing-block-print-textiles-jaipur | Sourcing & B2B | block print fabric wholesale india | CRAFT, /sourcing | Ganges is in Jaipur: strongest local-expertise piece; photos from real work if available |
| 5 | Mon 11 Jan | Shipping from India to Oman | ship-from-india-to-oman-guide | Country guides | ship from india to oman | CUSTOMS, /oman | Verify Oman VAT/duty threshold |
| 5 | Wed 13 Jan | Incoterms Explained for Small Importers Buying from India | incoterms-for-small-importers-india | Sourcing & B2B | incoterms explained | SOURCE, /glossary#incoterms | EXW/FOB/CIF/DAP/DDP with India examples |
| 6 | Mon 18 Jan | Ramadan and Eid Shopping from India for Gulf Families | ramadan-eid-shopping-from-india | Gifting & festivals | eid shopping from india | /blog/ship-from-india-to-uae-guide | Ramadan begins about early Feb 2027: publish ~3 weeks before; verify dates |
| 6 | Wed 20 Jan | Shipping from India to Bahrain | ship-from-india-to-bahrain-guide | Country guides | ship from india to bahrain | CUSTOMS, /bahrain | Verify Bahrain VAT/threshold |
| 6 | Fri 22 Jan | Sourcing Brassware from Moradabad | sourcing-brassware-moradabad | Sourcing & B2B | brass handicrafts wholesale india | CRAFT | Lacquer/tarnish QC; packaging |
| 7 | Mon 25 Jan | Shipping from India to Malaysia | ship-from-india-to-malaysia-guide | Country guides | ship from india to malaysia | CUSTOMS, /malaysia | Malaysia LVG tax (verify current) |
| 7 | Wed 27 Jan | HS Codes for Common Indian Products, Explained | hs-codes-common-indian-products | Shipping from India | hs code for indian handicrafts | CUSTOMS, /glossary#hs-code | Explain chapters (textiles 50–63, etc.); link to official tariff tools |
| 7 | — | **Store page:** Pepperfry | /shop-india/pepperfry | Store page | pepperfry international shipping | PROXY | Furniture: volumetric weight and sea freight caveats |
| 8 | Mon 1 Feb | Shipping from India to Japan | ship-from-india-to-japan-guide | Country guides | ship from india to japan | CUSTOMS, /japan | Japan consumption tax; plant/food rules (verify) |
| 8 | Wed 3 Feb | Importing Ayurvedic Products: Rules in the US, UK, EU and Australia | importing-ayurvedic-products-rules | Shipping from India | can i ship ayurvedic medicine from india | /blog/ship-spices-food-from-india-rules | High fact-check load: cite FDA, MHRA, EU, TGA |
| 8 | Fri 5 Feb | Shipping from India to Spain | ship-from-india-to-spain-guide | Country guides | ship from india to spain | CUSTOMS, /spain | EU rules; Canary Islands are outside the EU VAT area (verify) |
| 9 | Mon 8 Feb | Holi Supplies from India: What Can (and Can't) Be Shipped | holi-supplies-shipping-rules | Gifting & festivals | send holi colours abroad | /prohibited-items | Holi falls in March 2027; powders get inspected; verify dates |
| 9 | Wed 10 Feb | Gold and Silver Jewellery from India: Export and Import Rules | gold-silver-jewellery-from-india-rules | Shipping from India | can i ship gold jewellery from india | CUSTOMS | Indian export rules + destination duty; insurance and liability limits |
| 10 | Mon 15 Feb | Shipping from India to Switzerland (Non-EU Rules) | ship-from-india-to-switzerland-guide | Country guides | ship from india to switzerland | CUSTOMS, /switzerland | Swiss VAT and de minimis differ from EU (verify) |
| 10 | Wed 17 Feb | Sourcing Furniture from Jodhpur: Sea Freight Basics | sourcing-furniture-jodhpur | Sourcing & B2B | furniture sourcing india | CRAFT, SOURCE | Moisture content, LCL vs FCL, fumigation (ISPM 15) |
| 10 | — | **Store page:** JioMart | /shop-india/jiomart | Store page | jiomart international shipping | PROXY | Groceries: food rules emphasis |
| 11 | Mon 22 Feb | Shipping from India to Sweden | ship-from-india-to-sweden-guide | Country guides | ship from india to sweden | CUSTOMS, /sweden | EU rules; PostNord fees (verify) |
| 11 | Wed 24 Feb | Sea Freight vs Air Freight from India for Small Businesses | sea-vs-air-freight-from-india | Sourcing & B2B | sea freight from india | SOURCE | LCL/FCL, timelines, when air wins |
| 11 | Fri 26 Feb | How to Fill In a Customs Declaration (CN22/CN23 and Commercial Invoices) | customs-declaration-cn22-cn23-guide | Shipping from India | customs declaration form | SHIP, CUSTOMS | Good examples vs bad ("gift", "misc") |
| 12 | Mon 1 Mar | Shipping from India to South Africa (Broker Required) | ship-from-india-to-south-africa-guide | Country guides | ship from india to south africa | CUSTOMS, /south-africa | Broker requirement is on the prohibited-items page; explain what it means |
| 12 | Wed 3 Mar | Private Label Skincare from India: Formulation, Labelling, Compliance | private-label-skincare-india | Sourcing & B2B | private label cosmetics india | /blog/private-label-manufacturing-india | Cosmetics regulations by market; cite |
| 12 | Fri 5 Mar | Shopping Indian Kids' Clothes and Toys from Abroad | indian-kids-clothes-toys-from-abroad | Shopping Indian stores | indian kids clothes online international shipping | PROXY, /shop-india/firstcry | Toy safety standards; batteries |
| 12 | — | **Store page:** Purplle | /shop-india/purplle | Store page | purplle international shipping | PROXY | Beauty: flammables/aerosols rules |

**Totals:** 30 posts (weeks 1–12: 3, 2, 2, 3, 2, 3, 2, 3, 2, 2, 3, 3) and 4 store pages.

## Blocked until you confirm facts

Ready to write as soon as the fact is confirmed (see [TODO.md](TODO.md)):

| Piece | Needs |
|---|---|
| "How much does it cost to ship 1–10 kg from India to {country}?" (5 posts: US, UK, CA, AU, UAE) | A published rate card or calculator output |
| "How long does shipping from India to {country} take?" | Confirmed transit times per carrier/service |
| "Who pays customs duty with Ganges? DDP vs DAP explained" | DDP or DAP per destination |
| Ship from India to Israel guide | Confirmation that Ganges ships to Israel |
| "Send personal parcels from India (pickup service)" | Whether Ganges offers home pickup |
| Shop Blinkit / Zepto from abroad | Whether quick-commerce orders reach the warehouse |
| "How much can you save by consolidating?" with a worked example | One confirmed savings figure |

## Refresh schedule for existing content

| When | What |
|---|---|
| Every quarter (next: March 2027) | Re-check all 10 country guides and the customs pillar against official sources; bump `updated` |
| By early June 2027 | Refresh "Send Rakhi abroad" (Raksha Bandhan in August) |
| By early September 2027 | Refresh "Send Diwali gifts" and the ethnic-wear guide; check the Big Billion Days and Great Indian Festival timing |
| Monthly | Update the competitor table in "Best package forwarding services" (re-verify each site) |
| After each `seo:report` | Improve the top three quick-win pages |
