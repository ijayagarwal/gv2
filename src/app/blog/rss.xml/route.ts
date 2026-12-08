import { blogCategory } from "@/content/blog/categories";
import { blogLastModified, getAllPosts } from "@/lib/blog";
import { BRAND_DESCRIPTION, SITE_URL } from "@/lib/site-config";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc822 = (iso: string) => new Date(`${iso}T00:00:00Z`).toUTCString();

export function GET() {
    const items = getAllPosts()
        .map((p) => {
            const url = `${SITE_URL}/blog/${p.slug}`;
            return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(p.description)}</description>
      <category>${esc(blogCategory(p.category).name)}</category>
      <pubDate>${rfc822(p.published)}</pubDate>
    </item>`;
        })
        .join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Ganges Blog</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>${esc(BRAND_DESCRIPTION)}</description>
    <language>en</language>
    <lastBuildDate>${rfc822(blogLastModified())}</lastBuildDate>
${items}
  </channel>
</rss>
`;
    return new Response(xml, {
        headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
    });
}
