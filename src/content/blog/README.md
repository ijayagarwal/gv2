# Writing a Ganges blog post

Each post is one Markdown file in `posts/`. The file name is the URL:
`posts/volumetric-weight-explained.md` → `/blog/volumetric-weight-explained`.

The build **fails** if a post breaks a rule below, so mistakes can't go live.

## Template

```markdown
---
title: "Volumetric Weight Explained (with Worked Examples)"
description: "110–160 characters. The search-result snippet: say what the reader gets."
category: shipping-from-india   # see categories.ts
tags: ["volumetric weight", "shipping costs"]
keyword: "volumetric weight explained"            # from seo/keywords.csv
secondaryKeywords: ["dimensional weight", "chargeable weight"]
published: "2026-12-08"
updated: "2026-12-08"            # bump when the content changes meaningfully
pillar: false                    # true only for the 5 complete guides
ogHeadline: "Optional shorter headline for the social image"
faq:                             # at least 3; rendered on the page and as FAQ schema
  - q: "Question?"
    a: "Direct, self-contained answer."
sources:                         # official sources for any rule, duty or threshold
  - label: "HMRC: Tax and customs for goods sent from abroad"
    url: "https://www.gov.uk/goods-sent-from-abroad"
factCheck:                       # INTERNAL ONLY, never shown. What the owner must verify.
  - "Confirm the volumetric divisor Ganges uses"
---

Answer-first intro: the first paragraph answers the title question in 40–60 words.

## Question-style H2 headings

Body…
```

## Rules

- **Facts:** only Ganges facts that are on the site (see `src/content/*`). Never
  invent prices, transit times, savings percentages, reviews or statistics.
  Rules about duties and customs must link to an official source in `sources`.
- **No H1 in the body.** The title is the H1. Use `##` and `###`.
- **3–5 internal links**, including one up to the pillar guide of the topic.
  Internal links are checked at build time; a broken one fails the build.
- **One comparison table or checklist** where it helps the reader.
- **Length:** 1,200–2,000 words of real, specific help. No filler.
- **Competitors:** factual, sourced from their own pages, dated, never disparaging.
- Bump `updated` when you change the substance (not for typo fixes).
