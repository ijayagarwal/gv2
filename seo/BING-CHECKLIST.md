# Bing Webmaster Tools & IndexNow checklist

Bing's index powers Bing search, **Microsoft Copilot**, DuckDuckGo and Yahoo results, and it is also a source for **ChatGPT search**. Setting it up takes about 15 minutes.

## One-time setup

- [ ] **Deploy this branch first**, so the new sitemap (www.ganges.world URLs) and the IndexNow key file are live.
- [ ] Go to [Bing Webmaster Tools](https://www.bing.com/webmasters) and sign in.
- [ ] **Add the site by importing from Google Search Console** (fastest: it copies verification and sitemaps). Or:
  - [ ] Add `https://www.ganges.world` manually
  - [ ] Choose **HTML meta tag** verification, copy the `content` value, set it as `BING_SITE_VERIFICATION` in the hosting environment variables, redeploy, then click Verify
- [ ] **Submit the sitemap:** `https://www.ganges.world/sitemap.xml`
- [ ] **Check robots.txt** in Bing's robots tester; it should allow everything except `/api/`.
- [ ] **IndexNow:** Bing reads the key file at `https://www.ganges.world/<key>.txt` (the key is in `scripts/indexnow.mts`). Confirm it loads in a browser, then run `npm run seo:indexnow` once to submit every URL.
- [ ] **URL Inspection:** inspect the homepage, `/how-it-works`, `/sourcing` and `/blog`; request indexing if any show as not indexed.
- [ ] **Site Scan:** run one scan and fix anything flagged as an error.
- [ ] **Bing Places for Business:** claim the Ganges listing (import from Google Business Profile once that exists) with the exact NAP from [GEO-PLAYBOOK.md](GEO-PLAYBOOK.md) §2.

## After every content deploy

- [ ] `npm run seo:indexnow -- --since <YYYY-MM-DD>` (the date of your last submission). This pings Bing, Yandex, Seznam and Naver at once.

## Monthly

- [ ] **Search Performance:** compare with Search Console; Bing often has a different query mix (more desktop, older audiences, more Copilot referrals).
- [ ] **Backlinks report:** note new referring domains (press, directories) in the GEO playbook log.
- [ ] **Recommendations / SEO reports:** fix new errors.
- [ ] **Copilot check:** ask Copilot prompts 1, 3, 25 and 37 from [GEO-PROMPTS.md](GEO-PROMPTS.md) and log the results.

## Notes

- Bing doesn't use the `<meta name="keywords">` tag for ranking; ignore any advice to stuff it.
- IndexNow only tells engines that a URL changed. It doesn't guarantee indexing; quality and links still matter.
- Google does **not** use IndexNow; for Google, the sitemap plus Search Console's URL Inspection is the equivalent.
