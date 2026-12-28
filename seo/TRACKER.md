# SEO & GEO tracker

The live tracker is **[tracker.csv](tracker.csv)**: one row per indexable URL (116 after the blog was doubled on 18 Dec 2026). Open it in Excel or Google Sheets.

| Column | Filled by | Meaning |
|---|---|---|
| `url` | generated | Canonical URL |
| `type` | generated | page, country, store, store hub, blog hub, blog post |
| `target_keyword` | generated from [keywords.csv](keywords.csv) / post front matter | The main query this URL should rank for |
| `publish_date` | generated | Date the page went live (`existing` = before the SEO overhaul) |
| `indexed` | `npm run seo:report -- --inspect` | Y/N from Search Console URL Inspection |
| `impressions_28d`, `clicks_28d`, `avg_position_28d` | `npm run seo:report` | Search Console, last 28 days |
| `last_checked` | `npm run seo:report` | Date of the last report run |
| `ai_cited_chatgpt` / `_perplexity` / `_gemini` / `_claude` | you, manually | Y if that assistant cited or linked this URL in the [GEO prompt test](GEO-PROMPTS.md) |
| `notes` | you | Anything worth remembering (rewrites, new links, issues) |

## Weekly routine (about 20 minutes)

1. Run `npm run seo:report`. It saves `seo/reports/seo-report-<date>.md` and refreshes the metrics in `tracker.csv`.
2. Read the **Quick wins** table: queries where a page ranks 8–20. For the top three, improve the matching section (answer the query in the first paragraph under a heading that matches it), the title, or add 2–3 internal links from related posts.
3. Check **Pages losing clicks**. If a drop isn't seasonal, look for a competitor's new page or a SERP feature that took the click.
4. Run the 10 ★ prompts in [GEO-PROMPTS.md](GEO-PROMPTS.md).
5. After publishing or updating pages and deploying, run `npm run seo:indexnow -- --since <date>` to notify Bing and other IndexNow engines.

## Monthly routine

1. Run `npm run seo:report -- --inspect` to refresh the `indexed` column. Investigate any `N` older than two weeks in Search Console → Pages.
2. Run the full 40-prompt test in [GEO-PROMPTS.md](GEO-PROMPTS.md) (the 10 ★ prompts weekly) and record citations in the `ai_cited_*` columns.
3. In GA4, check **Reports → Engagement → Events** for `generate_lead`, `whatsapp_click`, `email_click`, `phone_click` and `sign_up_click`, broken down by `page_path` and `service`, to see which pages drive actions, not just traffic.
4. Re-check customs facts in the country guides (see [FACT-CHECK.md](FACT-CHECK.md)); bump `updated` in the post front matter when content changes.

## Priority pages to watch first

| URL | Target keyword |
|---|---|
| / | shop from india ship worldwide |
| /how-it-works | package forwarding india |
| /sourcing | sourcing agent india |
| /usa | ship from india to usa |
| /uk | ship from india to uk |
| /canada | ship from india to canada |
| /australia | ship from india to australia |
| /uae | ship from india to uae |
| /shop-india/myntra | myntra international shipping |
| /shop-india/amazon-india | buy from amazon india ship internationally |
| /blog/shipping-from-india-guide | international shipping from india |
| /blog/proxy-shopping-india-guide | proxy shopping india |
| /blog/sourcing-agent-india-guide | sourcing agent india guide |
| /blog/customs-duties-indian-goods-by-country | customs duty on indian goods by country |
| /blog/best-package-forwarding-services-india | best package forwarding service india |

## Analytics events (GA4)

Sent site-wide by `src/components/analytics/click-tracker.tsx`; no per-button code needed.

| Event | Fires when | Mark as key event? |
|---|---|---|
| `generate_lead` | The `/sourcing` enquiry form was delivered | Yes |
| `whatsapp_click` | A WhatsApp link to our number ("share this guide" links don't count) | Yes |
| `email_click`, `phone_click` | A link to our email address or phone number, or "Copy" in the maintenance popup | Yes |
| `sign_up_click` | Any link to dashboard.ganges.world | Yes |
| `sign_up_blocked` | The same links while the maintenance popup is on | No |
| `source_from_india_click` | Links to /sourcing, or WhatsApp links with a sourcing or bulk message | Optional (overlaps with `whatsapp_click`) |
| `blog_cta_click` | Any link inside the end-of-post CTA block | Optional |
| `enquiry_form_start`, `enquiry_form_error` | The form is started, or fails (param `error_type`) | No |

Each event carries `page_path`, `service` (sourcing, b2b, proxy, support, general), `cta_location` and `page_country`. Register these four as **custom dimensions** in GA4 (Admin → Custom definitions) to report on them. Nothing a visitor types is ever sent.

Changed on 28 December 2026: before this, `sign_up_click` also counted clicks that the maintenance popup blocked, `whatsapp_click` also counted "share this guide" links, and visits from localhost were counted. Don't compare earlier numbers directly.

UTM parameters from the landing URL are stored (first and last touch) and appended to dashboard sign-up links, so campaigns can be attributed through to sign-up. GA4 cross-domain measurement links ganges.world and dashboard.ganges.world into one session.
