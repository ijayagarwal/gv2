import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogHero, Breadcrumbs, PostCard } from "@/components/blog/blog-ui";
import { allTags, postsWithTag } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";

// Tag pages help readers browse but mostly repeat category listings, so they
// are noindex,follow and left out of the sitemap (avoids thin, duplicate pages).
export const dynamicParams = false;

export function generateStaticParams() {
    return allTags().map((t) => ({ tag: t.slug }));
}

type Props = { params: Promise<{ tag: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { tag: tagSlug } = await params;
    const tag = allTags().find((t) => t.slug === tagSlug);
    if (!tag) return {};
    return buildMetadata({
        title: `Posts tagged “${tag.name}” | Ganges Blog`,
        description: `Ganges guides about ${tag.name}: shipping, shopping and sourcing from India.`,
        path: `/blog/tag/${tag.slug}`,
        noindex: true,
    });
}

export default async function BlogTagPage({ params }: Props) {
    const { tag: tagSlug } = await params;
    const tag = allTags().find((t) => t.slug === tagSlug);
    if (!tag) notFound();
    const posts = postsWithTag(tag.slug);
    return (
        <main className="min-h-screen bg-cream">
            <BlogHero eyebrow="Tag" title={tag.name} intro={`${posts.length} guide${posts.length === 1 ? "" : "s"} about ${tag.name}.`}>
                <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: tag.name }]} />
            </BlogHero>
            <div className="mx-auto grid max-w-6xl gap-6 px-6 py-14 md:grid-cols-2 md:px-12 lg:grid-cols-3">
                {posts.map((p) => (
                    <PostCard key={p.slug} post={p} headingLevel="h2" />
                ))}
            </div>
        </main>
    );
}
