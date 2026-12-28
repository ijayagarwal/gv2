/**
 * Blog content loader. Posts are Markdown files with YAML front matter in
 * src/content/blog/posts/<slug>.md. Everything is read at build time; the
 * build fails loudly on a malformed post or a broken internal link, so a bad
 * post can never ship silently.
 *
 * Front matter (see src/content/blog/README.md for the full template):
 *   title, description, category, tags[], keyword, secondaryKeywords[],
 *   published, updated (YYYY-MM-DD), ogHeadline?, faq[{q,a}],
 *   sources[{label,url}], factCheck[] (internal — never rendered)
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";
import { BLOG_CATEGORIES } from "@/content/blog/categories";
import { COUNTRIES, type CountryData } from "@/lib/country-data";
import { STATIC_ROUTES } from "@/lib/routes";
import { SHOP_INDIA_SLUGS } from "@/content/shop-india/slugs";

const POSTS_DIR = path.join(process.cwd(), "src", "content", "blog", "posts");
const WORDS_PER_MINUTE = 220;

export interface BlogFaq {
    q: string;
    a: string;
}

export interface BlogSource {
    label: string;
    url: string;
}

export interface TocItem {
    id: string;
    text: string;
}

export interface BlogPostMeta {
    slug: string;
    title: string;
    description: string;
    category: string;
    tags: string[];
    keyword: string;
    secondaryKeywords: string[];
    published: string;
    updated: string;
    ogHeadline?: string;
    /** Pillar guides are featured on the hub and linked from cluster posts. */
    pillar: boolean;
    readingMinutes: number;
    wordCount: number;
}

export interface BlogPost extends BlogPostMeta {
    html: string;
    toc: TocItem[];
    faq: BlogFaq[];
    sources: BlogSource[];
    factCheck: string[];
    internalLinks: string[];
}

export const slugify = (s: string) =>
    s
        .toLowerCase()
        .replace(/&/g, " and ")
        .replace(/<[^>]+>/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");

export const tagSlug = slugify;

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function fail(slug: string, msg: string): never {
    throw new Error(`[blog] ${slug}.md: ${msg}`);
}

function str(slug: string, data: Record<string, unknown>, key: string): string {
    const v = data[key];
    // YAML turns unquoted dates into Date objects.
    if (v instanceof Date) return v.toISOString().slice(0, 10);
    if (typeof v !== "string" || !v.trim()) fail(slug, `missing "${key}"`);
    return v.trim();
}

function strList(slug: string, data: Record<string, unknown>, key: string, required = true): string[] {
    const v = data[key];
    if (v === undefined && !required) return [];
    if (!Array.isArray(v) || v.some((x) => typeof x !== "string")) fail(slug, `"${key}" must be a list of strings`);
    return v as string[];
}

/** Render Markdown to HTML, collecting the H2 table of contents and internal links. */
function render(slug: string, markdown: string) {
    const toc: TocItem[] = [];
    const internalLinks: string[] = [];
    const usedIds = new Set<string>();
    const marked = new Marked({ gfm: true });

    marked.use({
        renderer: {
            heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
                const inner = this.parser.parseInline(token.tokens);
                if (token.depth === 1) fail(slug, "don't use # (H1) in the body; the title is the H1");
                let id = slugify(token.text);
                while (usedIds.has(id)) id += "-2";
                usedIds.add(id);
                if (token.depth === 2) toc.push({ id, text: inner.replace(/<[^>]+>/g, "") });
                return `<h${token.depth} id="${id}">${inner}</h${token.depth}>\n`;
            },
            link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Link) {
                const text = this.parser.parseInline(token.tokens);
                const href = token.href;
                const title = token.title ? ` title="${token.title}"` : "";
                if (/^https?:\/\//.test(href)) {
                    return `<a href="${href}"${title} target="_blank" rel="noopener noreferrer">${text}</a>`;
                }
                if (href.startsWith("/")) internalLinks.push(href);
                return `<a href="${href}"${title}>${text}</a>`;
            },
            table(this: { parser: unknown }, token: Tokens.Table) {
                // Default rendering, wrapped so wide tables scroll on mobile.
                const head = token.header.map((c) => `<th scope="col">${marked.parseInline(c.text)}</th>`).join("");
                const body = token.rows
                    .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${marked.parseInline(c.text)}</th>` : `<td>${marked.parseInline(c.text)}</td>`)).join("")}</tr>`)
                    .join("");
                return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>\n`;
            },
        },
    });

    const html = marked.parse(markdown, { async: false }) as string;
    return { html, toc, internalLinks };
}

function load(file: string): BlogPost {
    const slug = file.replace(/\.md$/, "");
    if (!/^[a-z0-9-]+$/.test(slug)) fail(slug, "file name must be lowercase-kebab-case");
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const { data, content } = matter(raw);

    const title = str(slug, data, "title");
    const description = str(slug, data, "description");
    if (description.length < 110 || description.length > 160)
        fail(slug, `description is ${description.length} chars; keep it 110–160`);
    const category = str(slug, data, "category");
    if (!BLOG_CATEGORIES.some((c) => c.slug === category)) fail(slug, `unknown category "${category}"`);
    const published = str(slug, data, "published");
    const updated = str(slug, data, "updated");
    if (!DATE_RE.test(published) || !DATE_RE.test(updated)) fail(slug, "dates must be YYYY-MM-DD");
    if (updated < published) fail(slug, "updated is before published");

    const faqRaw = data.faq;
    if (!Array.isArray(faqRaw) || faqRaw.length < 3) fail(slug, "needs at least 3 FAQ items");
    const faq = faqRaw.map((f: unknown, i: number) => {
        const item = f as Record<string, unknown>;
        if (typeof item?.q !== "string" || typeof item?.a !== "string") fail(slug, `faq[${i}] needs q and a`);
        return { q: item.q.trim(), a: item.a.trim() };
    });

    const sourcesRaw = data.sources ?? [];
    if (!Array.isArray(sourcesRaw)) fail(slug, `"sources" must be a list`);
    const sources = sourcesRaw.map((s: unknown, i: number) => {
        const item = s as Record<string, unknown>;
        if (typeof item?.label !== "string" || typeof item?.url !== "string" || !/^https:\/\//.test(item.url))
            fail(slug, `sources[${i}] needs label and an https url`);
        return { label: item.label, url: item.url };
    });

    const { html, toc, internalLinks } = render(slug, content);
    const wordCount = content.replace(/[#*_>|`\-[\]()]/g, " ").split(/\s+/).filter(Boolean).length;

    return {
        slug,
        title,
        description,
        category,
        tags: strList(slug, data, "tags"),
        keyword: str(slug, data, "keyword"),
        secondaryKeywords: strList(slug, data, "secondaryKeywords"),
        published,
        updated,
        ogHeadline: typeof data.ogHeadline === "string" ? data.ogHeadline : undefined,
        pillar: data.pillar === true,
        readingMinutes: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
        wordCount,
        html,
        toc,
        faq,
        sources,
        factCheck: strList(slug, data, "factCheck", false),
        internalLinks,
    };
}

let cache: BlogPost[] | null = null;

/** All posts, newest first. Validates internal links across the whole set. */
export function getAllPosts(): BlogPost[] {
    if (cache) return cache;
    const files = fs.existsSync(POSTS_DIR) ? fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md")) : [];
    const posts = files.map(load).sort((a, b) => (a.published === b.published ? a.title.localeCompare(b.title) : b.published.localeCompare(a.published)));

    const known = new Set<string>([
        ...STATIC_ROUTES.map((r) => r.path),
        ...COUNTRIES.map((c) => `/${c.slug}`),
        "/blog",
        ...BLOG_CATEGORIES.map((c) => `/blog/category/${c.slug}`),
        ...posts.map((p) => `/blog/${p.slug}`),
        "/shop-india",
        ...SHOP_INDIA_SLUGS.map((x) => `/shop-india/${x}`),
    ]);
    for (const p of posts) {
        for (const href of p.internalLinks) {
            const pathOnly = href.split("#")[0].split("?")[0] || "/";
            if (!known.has(pathOnly)) fail(p.slug, `broken internal link ${href}`);
        }
    }
    cache = posts;
    return posts;
}

export function getPost(slug: string): BlogPost | undefined {
    return getAllPosts().find((p) => p.slug === slug);
}

const COUNTRY_GUIDE = /^ship-from-india-to-(.+)-guide$/;

/** The customs guide for a country page slug ("usa"), if one is published. */
export function countryGuide(countrySlug: string): BlogPost | undefined {
    return getPost(`ship-from-india-to-${countrySlug}-guide`);
}

/** The country a customs guide is about, or undefined for any other post. */
export function guideCountry(postSlug: string): CountryData | undefined {
    const slug = COUNTRY_GUIDE.exec(postSlug)?.[1];
    return slug ? COUNTRIES.find((c) => c.slug === slug) : undefined;
}

export function postsInCategory(category: string): BlogPost[] {
    return getAllPosts().filter((p) => p.category === category);
}

export function allTags(): { slug: string; name: string; count: number }[] {
    const map = new Map<string, { slug: string; name: string; count: number }>();
    for (const p of getAllPosts())
        for (const t of p.tags) {
            const s = tagSlug(t);
            const e = map.get(s) ?? { slug: s, name: t, count: 0 };
            e.count++;
            map.set(s, e);
        }
    return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function postsWithTag(slug: string): BlogPost[] {
    return getAllPosts().filter((p) => p.tags.some((t) => tagSlug(t) === slug));
}

/** Related posts: same category first, then most shared tags; pillars break ties. */
export function relatedPosts(post: BlogPost, limit = 3): BlogPost[] {
    const tags = new Set(post.tags.map(tagSlug));
    return getAllPosts()
        .filter((p) => p.slug !== post.slug)
        .map((p) => ({
            p,
            score:
                (p.category === post.category ? 3 : 0) +
                p.tags.filter((t) => tags.has(tagSlug(t))).length * 2 +
                (p.pillar ? 1 : 0) +
                (post.internalLinks.includes(`/blog/${p.slug}`) ? 2 : 0),
        }))
        .sort((a, b) => b.score - a.score || b.p.published.localeCompare(a.p.published))
        .slice(0, limit)
        .map((x) => x.p);
}

/** Latest content date across all posts (for the sitemap and llms files). */
export function blogLastModified(): string {
    return getAllPosts().reduce((max, p) => (p.updated > max ? p.updated : max), "2026-12-08");
}
