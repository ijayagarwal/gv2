# Off-site plan: 90 days

*Written 28 December 2026 for the Ganges owner. Nothing in this plan has been posted, sent or signed up for.*

The website now explains the service. What is missing is proof from other people: reviews, listings, articles and honest answers in communities. This plan builds that slowly and truthfully.

**The goal is qualified leads:** sourcing enquiries, business enquiries and sign-ups. Nobody can promise rankings, AI mentions or a number of leads, so this plan promises none.

**Rules for everything below**

- No bought links, fake reviews, fake mentions or automated posting.
- Always say you work for Ganges.
- Only use numbers you can prove. Do not repeat "500+ master artisans", "50+ countries" or "thousands of global shoppers" anywhere until they are confirmed.
- Stop if an editor or moderator says no. Send one follow-up at most.

## 1. Before you start

Day 1 is the day the new website version is live. Do these first, because everything else sends people to the site.

| Needed | Why |
|---|---|
| Merge and deploy the latest branch | The new country pages, guides and tracking are not live until then |
| Add `RESEND_API_KEY` in Vercel and send one test enquiry | The enquiry form stays hidden without it |
| Reply to every WhatsApp message and email within your support hours | New visitors are wasted if nobody answers |
| Decide who does this work | A person who knows the business. My estimate is 3 to 4 hours a week. |

## 2. The 90 days at a glance

| Weeks | Do this | Finished when |
|---|---|---|
| 1 | Search Console and Bing setup (section 3). First AI test ([ai-visibility.md](ai-visibility.md)). | Sitemap accepted in both; the first 25 answers are logged |
| 2 | Company profiles (section 5). Decide on Google Business Profile (section 4). | Every profile shows the same facts |
| 3 | Start the review process (section 6). | Every customer delivered since then has been asked |
| 4 | Outreach batch 1: targets 1 to 5 (section 8). Check export council rules (section 5). First monthly check (section 10). | 5 pitches sent |
| 5–6 | Outreach batch 2: targets 6 to 10. **Textile Society of America's spring deadline is 15 February, so send target 10 earlier if you start late.** Begin reading Reddit and Quora (section 9). | 5 pitches sent; list of allowed communities made |
| 7–8 | Outreach batch 3: targets 11 to 15. Answer 2 questions a week in communities. Second monthly check. | 5 pitches sent |
| 9–10 | Outreach batch 4: targets 16 to 20. Fill in the [case study template](case-study-template.md) if a customer agrees. | 5 pitches sent |
| 11–12 | Write any accepted articles. One follow-up to editors who did not reply. | All replies answered |
| 13 | Third monthly check. Keep what brought enquiries and drop the rest. | Next 90 days decided |

## 3. Search Console and Bing Webmaster Tools

**Setup, week 1.** Follow the steps in [MANUAL-CHECKLIST.md](MANUAL-CHECKLIST.md) (section B) and [BING-CHECKLIST.md](BING-CHECKLIST.md). In short:

1. Verify `ganges.world` as a **Domain** property in Google Search Console, then submit `https://www.ganges.world/sitemap.xml`.
2. Import the site into Bing Webmaster Tools from Search Console, and check the sitemap came across.
3. Run `npm run seo:indexnow` once. This tells Bing about the new pages. Google does not use it.
4. In both tools, inspect these pages and ask for indexing: `/`, `/sourcing`, `/usa`, `/uk`, `/uae`, `/canada`, `/australia`, `/blog/sourcing-agent-india-guide`, `/blog/ship-from-india-to-usa-guide`, `/blog/ship-from-india-to-uk-guide`.

**Checks**

| How often | Look at | Act when |
|---|---|---|
| Weekly, 10 minutes | Search Console → Pages, and Performance filtered to `/sourcing` | A priority page is "not indexed", or clicks fall sharply |
| Monthly | Queries for each priority page, compared with [keyword-map.md](keyword-map.md) | Two of our pages appear for the same query, or a useful query has no page |
| Monthly | GA4 → Pages and screens, by page path | The "404" page gets views: find the address and ask for a redirect |
| Monthly | Links report in Search Console, Backlinks in Bing | A new site links to us: thank them; no action for spam |

## 4. Google Business Profile: decide before creating one

Google only allows a profile for a business that [meets customers in person during its stated hours](https://support.google.com/business/answer/13763036). Online-only businesses are not eligible. An office or warehouse that only stores and ships parcels does not appear to qualify.

| Your situation | What to do |
|---|---|
| Buyers visit the Jaipur or Delhi office during fixed hours, and there is a permanent sign | You may be eligible. Create one profile per real, staffed office. |
| You travel to meet customers in person | You may be eligible as a service-area business. Hide the address. |
| Everything happens on WhatsApp, email and courier | **Do not create a profile.** It can be suspended. |

Visiting makers or factories is not the same as meeting customers. Bing Places and Apple Business Connect are also meant for places people can visit, so read their rules and make the same decision there.

## 5. Company profiles and trade directories

**Use these facts, word for word, everywhere.**

```
Name:         Ganges
Website:      https://www.ganges.world
Description:  Ganges (ganges.world) is a sourcing agent and parcel forwarding service
              based in Jaipur, India, that helps overseas buyers find, buy and ship
              products from India.
Legal name:   JAY PARAS AGENCIES (sole proprietorship)
Office:       Agra Road, Jaipur, Rajasthan, India (registered office). Also in Delhi.
Phone:        +91 82098 93843 (also WhatsApp)
Email:        support@ganges.world
Hours:        8:00–23:00 IST, 7 days a week
Started:      late 2025
Sourcing fee: 15% of the product cost on the first order, 10% from the second
```

**Free profiles, week 2:** LinkedIn company page, Instagram, Facebook, X, YouTube and Crunchbase. Update the ones that exist before making new ones.

**Trade directories and memberships.** Join only if you qualify and would use the membership. Check the fees and rules on each site; I have not confirmed them.

| Organisation | Why it could help | Check first |
|---|---|---|
| [Export Promotion Council for Handicrafts (EPCH)](https://www.epch.in/) | Handicraft buyers use its member directory and fairs | Needs an active Import Export Code (IEC). Ask if a sourcing agent can join. |
| Federation of Indian Export Organisations (FIEO) | For exporters without a product council of their own | Needs an IEC. Its website did not open for me, so confirm everything by phone. |
| [UK India Business Council](https://www.ukibc.com/) | UK companies trading with India | Membership may be aimed at larger companies |
| [Australia India Business Council](https://aibc.org.au/) | Australian companies trading with India | If overseas companies can join |
| [Indian Business and Professional Council, Dubai](https://www.ibpcdubai.com/membership-application.php) | Indian business owners in Dubai; has a member directory | Its form asks for an Emirates ID, so you probably need someone living in the UAE |
| IndiaMART seller profile | Buyers search there for suppliers | Describe Ganges as a sourcing agent, never as the manufacturer |

Skip directories that ask for payment in return for a link, or that list any business without checking.

## 6. Reviews: ask every real customer in the same way

**Use Trustpilot as the main platform.** It is independent and does not need a physical office. If you turn out to be eligible for Google Business Profile, choose **one** platform per customer by a fixed rule, such as alternating orders. Never choose by how happy the customer was.

**Process**

1. Claim the free Trustpilot profile for `ganges.world`.
2. Three days after each delivery is confirmed, send the message below. Send it to **every** customer, including anyone who had a problem.
3. Send one reminder after 7 days. Then stop.
4. Write down the order number, date asked and date reminded. Do not record who left which rating.
5. Reply to every review within 3 days. Thank people, fix problems, and never argue or share order details in public.

**The message**

> Hello [name], your parcel from Ganges was delivered on [date]. Would you like to write a review of your experience? Good or bad, it helps other buyers and helps us improve: [your Trustpilot link]. It is your choice, and it will not affect any order.

**Never do this**

- Offer a discount, gift, refund or free shipping for a review. [Trustpilot](https://legal.trustpilot.com/for-businesses/guidelines-for-businesses/1) and [Google](https://support.google.com/contributionpolicy/answer/7400114) both ban it.
- Ask only happy customers, or ask "are you happy?" first and send the link only to those who say yes.
- Write reviews yourself, or ask staff, family or friends to.
- Ask for a certain star rating, or for a bad review to be removed.

Before customers' names or emails are uploaded to Trustpilot, the Privacy Policy should mention it. Sending the link yourself avoids the upload. The homepage testimonials are separate: do not copy them onto a review site, and do not add star-rating code for them.

## 7. How to write a pitch

- **Write it yourself, in your own words.** Section 8 gives ideas, not text to paste. Craftsmanship Magazine says it deletes AI-written pitches and blocks the sender, and other editors may do the same.
- Read three recent articles on the site first, and mention one that matters to your idea.
- Keep it under 150 words: the idea, why their readers need it, what you know first-hand, and who you are.
- Say it plainly: "I run Ganges, a sourcing agent in Jaipur."
- Offer something useful even if they never link to us. Do not ask for a link and do not pay for one. If a site wants money, it is an advert and must be labelled as one.
- Check customs facts on the official source on the day you send. They change often.

## 8. Twenty outreach targets

I opened each site on 28 December 2026. "Guidelines read" means I read its rules for contributors. "Contact only" means I found a site or contact page, but no clear rules, so ask first whether they take outside ideas.

### Indian communities abroad

| # | Target | Status | Why them | Pitch idea |
|---|---|---|---|---|
| 1 | [India Currents](https://indiacurrents.com/write-for-us/) (USA) | Guidelines read: send a short summary, bio and photo; allow 2 weeks | Indian American readers who buy and receive parcels from India | "The $800 duty-free rule is suspended: what a parcel from India now costs." One parcel explained line by line. |
| 2 | [New India Abroad](https://www.newindiaabroad.com/guidelines-for-columnists) (USA) | Guidelines read: original column, 600–800 words | Publishes columns on issues that affect the diaspora | A column on how changing US duties affect small Indian American shops that import from India |
| 3 | [American Bazaar](https://americanbazaaronline.com/contact-us/) (USA) | Contact only | Business news for Indian Americans | A Jaipur view of the proposed extra US duties: what small buyers are asking and what is still undecided |
| 4 | [SEEMA](https://www.seema.com/contact-us/) (USA) | Contact only | Covers South Asian women, including business owners | "Starting a small clothing or home label with makers in India": five questions to ask before paying a deposit |
| 5 | [Eastern Eye](https://www.easterneye.biz/contact-us/) (UK) | Contact only | British Asian readers and business owners | "Many Indian goods can now enter the UK at 0% duty, but only with the right proof." What small shops must ask their supplier for. |
| 6 | [DESIblitz](https://www.desiblitz.com/contact-us/) (UK) | Contact only | British Asian lifestyle and fashion | How to tell hand block print from machine print when buying online |
| 7 | [Indian Link](https://www.indianlink.com.au/stories/) (Australia) | Guidelines read: looks for contributors who know the publication | Indian Australians | "Bringing Indian crafts into Australia: GST, and why wood and plant materials get checked" |
| 8 | [Khaleej Times](https://www.khaleejtimes.com/contact-us) (UAE) | Contact page lists an address for contributions | Large Indian readership in the UAE | A reader letter: what to check before sending festival shopping from India to the UAE. Confirm the current duty limit with Dubai Customs first. |

### Craft and textile sites

| # | Target | Status | Why them | Pitch idea |
|---|---|---|---|---|
| 9 | [Selvedge, online stories](https://www.selvedge.org/collections/contribute-to-the-blog) (UK) | Guidelines read: guest posts about textiles, unpaid | Readers who care how cloth is made | One block-printing workshop, from carving the block to washing the cloth. Needs the maker's permission and real photos. |
| 10 | [Textile Society of America newsletter](https://textilesocietyofamerica.org/news/newsletters/submit-to-tsa-news) | Guidelines read: open to non-members; deadlines 15 February and 15 August | Textile makers, scholars and collectors | A documented visit to a Jaipur-area print workshop. Not a sales piece. |
| 11 | [Craftsmanship Magazine](https://craftsmanship.net/write-for-us/) (USA) | Guidelines read: real stories only, no AI text | Long features on skilled makers | A brass worker or block carver whose trade is changing, with the maker's own words |
| 12 | [Garland Magazine](https://garlandmag.com/) (Australia) | Contact only | Craft stories across the Asia-Pacific | The path of one object from a Rajasthan workshop to a home abroad, told by the people who handled it |
| 13 | [Craft Industry Alliance](https://craftindustryalliance.org/) (USA) | Contact only | Craft business owners who buy materials | "Buying printed fabric from India in small quantities": minimum orders, samples, shrinkage and duty |
| 14 | [Mr X Stitch](https://mrxstitch.com/contact/) (UK) | Contact only | Contemporary embroidery readers | A photo guide to common Indian embroidery styles, with the makers named |

### Importers and small businesses

| # | Target | Status | Why them | Pitch idea |
|---|---|---|---|---|
| 15 | [SmallBusiness.co.uk](https://smallbusiness.co.uk/contact-us/) | Guidelines read: takes some one-off outside posts, unpaid | UK small business owners | "Importing from India in 2027: a checklist for your first order", including proof of origin for 0% duty |
| 16 | [Small Business Trends](https://smallbiztrends.com/contact/) (USA) | Contact form has a "Story Pitch" option | US small business owners | "How to check an Indian supplier in 15 minutes": GST number, export code, video call, sample |
| 17 | [Gift Focus](https://www.giftfocus.com/contact) (UK) | Takes news by email | Independent gift shops choosing stock | A short buyer's note on Indian brass and block-printed gifts: what to ask and what often goes wrong |
| 18 | [Global Trade Magazine](https://www.globaltrademag.com/contact-us/) (USA) | Editorial contact listed | Importers and logistics staff | What the 50% US duty on brass household goods means for small orders, with one worked example |
| 19 | [Enterprise Nation](https://www.enterprisenation.com/) (UK) | Contact only | UK small business community with events and advice | Offer a free question session on buying from India, with no selling |
| 20 | [Indo-Canada Chamber of Commerce](https://iccconline.org/contact) (Canada) | Contact only | Members who trade between India and Canada | A practical talk or article on small orders from India: samples, inspection, duty and GST |

**Our own pages that support these pitches:** the [sourcing](https://www.ganges.world/blog/sourcing-agent-india-guide), [supplier checks](https://www.ganges.world/blog/find-reliable-manufacturer-india), [Jaipur block print](https://www.ganges.world/blog/sourcing-block-print-textiles-jaipur), [Moradabad brass](https://www.ganges.world/blog/sourcing-brassware-moradabad), [USA](https://www.ganges.world/blog/ship-from-india-to-usa-guide) and [UK](https://www.ganges.world/blog/ship-from-india-to-uk-guide) guides. Do not send the same article to two places, and do not copy one of our guides: editors want original work.

**Keep a simple log:** target, date sent, reply, result, link if published, and enquiries that mention it.

## 9. Reddit and Quora

Use one real, named account per person. The aim is to be useful, not to post links.

1. **Weeks 5–6: only read.** Open each community's rules page and write down what it allows. Rules change, so do not rely on this document.
2. **From week 7: answer about 2 questions a week** that you can answer from real work.
3. **Give the full answer in the post.** Add one link only if the rules allow it and it adds something. Most answers should have no link.
4. **Never** ask a question so you can answer it yourself, use a second account, ask friends to vote, or send unwanted private messages.

**Say this in every answer:** "I work for Ganges, a sourcing agent and parcel forwarder in Jaipur, so I am not neutral."

| Place | What I found | Good questions to answer |
|---|---|---|
| r/smallbusiness | Promotion reported as allowed only in the weekly promotion thread | Finding and checking overseas suppliers |
| r/quilting | Shop links reported as allowed only in its deals thread | Hand block print, shrinkage, colour bleeding |
| r/Entrepreneur | Sources disagree about its rules | Small first orders, samples, deposits |
| Quora | [Its rules](https://help.quora.com/hc/en-us/articles/360000470706-Platform-Policies) list posting questions to promote a business, and excessive promotion of one service, as spam | "How do I find a manufacturer in India?" and "How do I ship from India to the USA?" |

The Reddit notes come from other websites, not from the live rules pages. Check each one yourself before posting.

## 10. Measure each month

| Measure | Where | Month 1 | Month 2 | Month 3 |
|---|---|---|---|---|
| Sourcing enquiries that fit (real product, quantity and country) | WhatsApp, email, form | | | |
| Business enquiries that fit | WhatsApp, email, form | | | |
| Enquiries that became orders | Your order records | | | |
| Form enquiries, WhatsApp clicks, email clicks | GA4: `generate_lead`, `whatsapp_click`, `email_click` | | | |
| Reviews asked for / received | Your review log | | | |
| Articles or listings published by others | Outreach log | | | |
| AI answers that mention us, out of 25 | [ai-visibility.md](ai-visibility.md) | | | |

Ask every new enquiry: **"How did you hear about us?"** For a small business, that answer tells you more than analytics.

A click is not a lead. Count an enquiry as a lead only when a person has told you what they want.

## 11. What only you can supply

1. Do buyers visit the Jaipur or Delhi office in person? This decides Google Business Profile.
2. Do you have a GST number and an Import Export Code? The export councils need the code, and buyers will ask.
3. Who will be the named person for articles and community answers?
4. Which makers would agree to be photographed and named?
5. Can you share one real order, with the customer's permission, for the case study?
