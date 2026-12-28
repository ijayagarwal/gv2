import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { Breadcrumbs, GuideServiceNote, PostCard, PostCta, ShareLinks, formatDate } from "@/components/blog/blog-ui";
import { JsonLd } from "@/components/seo/json-ld";
import { blogCategory } from "@/content/blog/categories";
import { getAllPosts, getPost, guideCountry, relatedPosts, tagSlug } from "@/lib/blog";
import { countryInSentence } from "@/lib/country-data";
import { blogPostingSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { buildMetadata, ogImagePath } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
    return getAllPosts().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const seoTitle = (title: string) => (`${title} | ${SITE_NAME}`.length <= 65 ? `${title} | ${SITE_NAME}` : title);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = getPost((await params).slug);
    if (!post) return {};
    const meta = buildMetadata({
        title: seoTitle(post.title),
        description: post.description,
        path: `/blog/${post.slug}`,
        ogHeadline: post.ogHeadline ?? post.title,
        ogEyebrow: blogCategory(post.category).name,
        type: "article",
    });
    return {
        ...meta,
        openGraph: {
            ...meta.openGraph,
            type: "article",
            publishedTime: post.published,
            modifiedTime: post.updated,
            section: blogCategory(post.category).name,
            tags: post.tags,
        },
    };
}

export default async function BlogPostPage({ params }: Props) {
    const post = getPost((await params).slug);
    if (!post) notFound();
    const category = blogCategory(post.category);
    const path = `/blog/${post.slug}`;
    const related = relatedPosts(post);
    const country = guideCountry(post.slug);

    return (
        <main className="min-h-screen bg-cream" data-page-service={post.category === "sourcing-and-b2b" ? "sourcing" : "proxy"}>
            <JsonLd
                data={[
                    blogPostingSchema({
                        title: post.title,
                        description: post.description,
                        path,
                        published: post.published,
                        updated: post.updated,
                        image: ogImagePath(post.ogHeadline ?? post.title, category.name),
                        keywords: [post.keyword, ...post.secondaryKeywords],
                        section: category.name,
                        wordCount: post.wordCount,
                    }),
                    breadcrumbSchema([
                        { name: "Blog", path: "/blog" },
                        { name: category.name, path: `/blog/category/${category.slug}` },
                        { name: post.title, path },
                    ]),
                    faqSchema(post.faq.map((f) => ({ question: f.q, answer: f.a }))),
                ]}
            />

            <header className="bg-navy px-6 pb-14 pt-36 text-white md:px-12">
                <div className="mx-auto max-w-4xl">
                    <Breadcrumbs
                        items={[
                            { name: "Home", href: "/" },
                            { name: "Blog", href: "/blog" },
                            { name: category.name, href: `/blog/category/${category.slug}` },
                        ]}
                    />
                    <h1 className="mt-6 font-serif text-3xl font-bold leading-tight md:text-5xl">{post.title}</h1>
                    <p className="mt-5 text-lg text-white/75">{post.description}</p>
                    <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/60">
                        <span>
                            By{" "}
                            <Link href="/about" className="text-white/85 underline-offset-4 hover:underline">
                                the Ganges team
                            </Link>
                        </span>
                        <span>
                            Last updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4" aria-hidden /> {post.readingMinutes} min read
                        </span>
                    </p>
                </div>
            </header>

            <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 md:px-12 lg:grid-cols-[1fr_16rem]">
                <article className="min-w-0">
                    {post.toc.length > 2 && (
                        <nav aria-label="On this page" className="mb-10 rounded-2xl border border-navy/10 bg-white p-6 lg:hidden">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-navy/50">On this page</h2>
                            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-navy">
                                {post.toc.map((t) => (
                                    <li key={t.id}>
                                        <a href={`#${t.id}`} className="hover:text-saffron-dark">
                                            {t.text}
                                        </a>
                                    </li>
                                ))}
                            </ol>
                        </nav>
                    )}

                    <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.html }} />

                    {country && <GuideServiceNote slug={country.slug} place={countryInSentence(country)} />}

                    <section className="mt-14" aria-labelledby="faq-title">
                        <h2 id="faq-title" className="font-serif text-2xl font-bold text-navy md:text-3xl">
                            Frequently asked questions
                        </h2>
                        <div className="mt-6 space-y-4">
                            {post.faq.map((f) => (
                                <div key={f.q} className="rounded-2xl border border-navy/10 bg-white p-6">
                                    <h3 className="font-bold text-navy">{f.q}</h3>
                                    <p className="mt-2 leading-relaxed text-navy/75">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {post.sources.length > 0 && (
                        <section className="mt-12" aria-labelledby="sources-title">
                            <h2 id="sources-title" className="text-lg font-bold text-navy">
                                Sources
                            </h2>
                            <p className="mt-1 text-sm text-navy/60">
                                Rules and rates change. Check the official source before you ship.
                            </p>
                            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-navy/75">
                                {post.sources.map((s) => (
                                    <li key={s.url}>
                                        <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-saffron-dark">
                                            {s.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    <div className="mt-12 flex flex-wrap items-start justify-between gap-8 border-t border-navy/10 pt-8">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-navy/50">Tags</p>
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {post.tags.map((t) => (
                                    <li key={t}>
                                        <Link
                                            href={`/blog/tag/${tagSlug(t)}`}
                                            className="inline-block rounded-full bg-navy/5 px-3 py-1.5 text-xs font-semibold text-navy hover:bg-saffron/20"
                                        >
                                            {t}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <ShareLinks path={path} title={post.title} />
                    </div>

                    <PostCta category={post.category} path={path} />
                </article>

                {post.toc.length > 2 && (
                    <aside className="hidden lg:block">
                        <nav aria-label="On this page" className="sticky top-32 rounded-2xl border border-navy/10 bg-white p-6">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-navy/50">On this page</h2>
                            <ol className="mt-3 space-y-2 text-sm text-navy">
                                {post.toc.map((t) => (
                                    <li key={t.id}>
                                        <a href={`#${t.id}`} className="block leading-snug hover:text-saffron-dark">
                                            {t.text}
                                        </a>
                                    </li>
                                ))}
                            </ol>
                        </nav>
                    </aside>
                )}
            </div>

            {related.length > 0 && (
                <section className="border-t border-navy/10 bg-white px-6 py-16 md:px-12" aria-labelledby="related-title">
                    <div className="mx-auto max-w-6xl">
                        <h2 id="related-title" className="font-serif text-2xl font-bold text-navy md:text-3xl">
                            Keep reading
                        </h2>
                        <div className="mt-8 grid gap-6 md:grid-cols-3">
                            {related.map((p) => (
                                <PostCard key={p.slug} post={p} />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}
