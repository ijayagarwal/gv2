import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogHero, Breadcrumbs, PostCard } from "@/components/blog/blog-ui";
import { JsonLd } from "@/components/seo/json-ld";
import { BLOG_CATEGORIES } from "@/content/blog/categories";
import { postsInCategory } from "@/lib/blog";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
    return BLOG_CATEGORIES.filter((c) => postsInCategory(c.slug).length > 0).map((c) => ({ category: c.slug }));
}

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { category: categorySlug } = await params;
    const c = BLOG_CATEGORIES.find((x) => x.slug === categorySlug);
    if (!c) return {};
    return buildMetadata({
        title: `${c.name}: Guides & Advice | Ganges Blog`,
        description: c.description,
        path: `/blog/category/${c.slug}`,
        ogHeadline: c.name,
        ogEyebrow: "Ganges blog",
    });
}

export default async function BlogCategoryPage({ params }: Props) {
    const { category: categorySlug } = await params;
    const c = BLOG_CATEGORIES.find((x) => x.slug === categorySlug);
    if (!c) notFound();
    const posts = postsInCategory(c.slug);
    const path = `/blog/category/${c.slug}`;

    return (
        <main className="min-h-screen bg-cream">
            <JsonLd
                data={[
                    {
                        ...webPageSchema({ name: c.name, description: c.description, path, type: "CollectionPage" }),
                        hasPart: posts.map((p) => ({ "@id": `${SITE_URL}/blog/${p.slug}#article` })),
                    },
                    breadcrumbSchema([
                        { name: "Blog", path: "/blog" },
                        { name: c.name, path },
                    ]),
                ]}
            />
            <BlogHero eyebrow="Blog category" title={c.name} intro={c.description}>
                <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: c.name }]} />
            </BlogHero>
            <div className="mx-auto grid max-w-6xl gap-6 px-6 py-14 md:grid-cols-2 md:px-12 lg:grid-cols-3">
                {posts.map((p) => (
                    <PostCard key={p.slug} post={p} headingLevel="h2" />
                ))}
            </div>
        </main>
    );
}
