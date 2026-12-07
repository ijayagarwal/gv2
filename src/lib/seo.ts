import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site-config";

interface PageSeo {
    /** Full <title>, used as-is (no template). Aim for 50–60 characters. */
    title: string;
    /** Meta description. Aim for 140–160 characters. */
    description: string;
    /** Path of the page, e.g. "/sourcing". Becomes the canonical URL. */
    path: string;
    /** Short headline printed on the generated social image. Defaults to `title`. */
    ogHeadline?: string;
    /** Small label above the headline on the social image. */
    ogEyebrow?: string;
    type?: "website" | "article";
    noindex?: boolean;
}

/** URL of the generated 1200×630 social card for a page (see src/app/og/route.tsx). */
export function ogImagePath(headline: string, eyebrow?: string) {
    const params = new URLSearchParams({ title: headline });
    if (eyebrow) params.set("eyebrow", eyebrow);
    return `/og?${params.toString()}`;
}

/**
 * Builds the complete metadata object for a page: title, description,
 * canonical, Open Graph, Twitter card and (optionally) noindex.
 *
 * Pages must set images explicitly: in Next.js a page-level `openGraph`
 * object replaces the parent's, so an inherited image would be dropped.
 */
export function buildMetadata({
    title,
    description,
    path,
    ogHeadline,
    ogEyebrow,
    type = "website",
    noindex = false,
}: PageSeo): Metadata {
    const image = {
        url: ogImagePath(ogHeadline ?? title, ogEyebrow),
        width: 1200,
        height: 630,
        alt: ogHeadline ?? title,
    };

    return {
        title: { absolute: title },
        description,
        alternates: { canonical: path },
        openGraph: {
            type,
            url: path,
            siteName: SITE_NAME,
            locale: "en_US",
            title,
            description,
            images: [image],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image.url],
        },
        ...(noindex && { robots: { index: false, follow: true } }),
    };
}
