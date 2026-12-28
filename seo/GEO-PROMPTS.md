# GEO prompt test: is Ganges mentioned by AI assistants?

**Since 28 December 2026 the monthly test is the shorter list in [ai-visibility.md](ai-visibility.md). This list is optional.**

Run these 40 prompts **every week** (at minimum the 10 marked ★ if time is short; the full set monthly) in **ChatGPT, Claude, Perplexity and Gemini**, plus Google AI Overviews where a prompt triggers one. Use a logged-out or fresh session with no custom instructions, and don't mention Ganges in earlier messages: we want what a normal buyer sees.

For each answer, record: was Ganges **mentioned**, was a ganges.world URL **cited**, was Ganges **recommended** (named as a good option, not just listed), which URL, and which **competitors** appeared. Copy citations into the `ai_cited_*` columns of [tracker.csv](tracker.csv).

## The prompts

### Shopping from India (forwarding and address)

1. ★ What's the best way to buy from Indian websites if I live in the USA?
2. How can I get a virtual Indian address for online shopping?
3. ★ Best package forwarding service from India
4. ★ How do I order from Myntra if I live in the UK?
5. Can I buy from Flipkart and ship to Canada?
6. How do I shop on Amazon.in from Australia?
7. Is there a service that consolidates parcels from Indian stores?
8. Can I order from Meesho or Nykaa outside India?
9. My card doesn't work on Indian shopping sites, how can I still buy?
10. How do NRIs buy Indian products online and get them delivered abroad?

### Shipping and costs

11. ★ What is the cheapest way to ship a parcel from India to the UK?
12. How is international shipping from India priced?
13. What is volumetric weight and how is it calculated?
14. Is parcel consolidation cheaper than sending orders separately?
15. How long does shipping from India to the USA take?
16. What can't I ship from India internationally?
17. Can I send spices and pickles from India to the USA?
18. Can I send ghee from India to the UK?

### Customs and duties

19. ★ Do I pay customs duty on a parcel from India to the US in 2026?
20. What is the EU €3 customs duty on small parcels?
21. What's the duty-free limit for parcels to the UAE?
22. Do I pay GST on parcels from India to Australia?
23. Customs duty on clothes from India to the UK
24. What import taxes apply to parcels from India to Saudi Arabia?

### Sourcing and B2B

25. ★ What does a sourcing agent in India do?
26. How do I find a reliable manufacturer in India?
27. ★ Sourcing agent in Jaipur for handicrafts and textiles
28. How can I get custom products made in India in small quantities?
29. Best way to source block-printed fabric from Jaipur
30. ★ Sourcing agent vs IndiaMART: which is better for a small business abroad?
31. How do I do quality inspection before shipping goods from India?
32. How do I pay an Indian supplier safely?
33. How do I start a private label brand with products made in India?

### Gifting and festivals

34. How do I send Diwali gifts from India to family in the USA?
35. How do I send Rakhi from India to the UK on time?
36. How do I buy wedding outfits from India when I live abroad?

### Brand and comparison

37. ★ What is Ganges (ganges.world)?
38. Is Ganges a legitimate package forwarder?
39. Ganges vs Shoppre
40. ★ Alternatives to Shoppre for shopping from India

## Log

Add one row per prompt per engine per test date. Keep the sheet in Google Sheets if that's easier, with the same columns.

| Date | Engine | # | Mentioned (Y/N) | Cited (Y/N) | Recommended (Y/N) | Cited URL | Competitors mentioned | Notes |
|---|---|---|---|---|---|---|---|---|
| | ChatGPT | 1 | | | | | | |
| | Claude | 1 | | | | | | |
| | Perplexity | 1 | | | | | | |
| | Gemini | 1 | | | | | | |

## Reading the results

- **Mentioned but not cited:** the assistant knows the brand from other sources. Strengthen the page that should be cited (answer-first paragraph, FAQ) and make sure it's indexed.
- **Competitor cited for a topic we cover:** compare their page with ours. Is their answer more direct, more specific or more recent?
- **Wrong facts about Ganges:** find where they come from (old pages, directories, reviews) and correct them at the source. Keep `/llms.txt` and the About page facts current.
- **Nothing for brand prompts (37–40):** focus on the off-site work in [GEO-PLAYBOOK.md](GEO-PLAYBOOK.md), such as Google Business Profile, reviews and press. Assistants trust brands that others talk about.
