import NewsroomPage from "@/components/pages/newsroom-page";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const PATH = "/newsroom";
const TITLE = "Ganges Newsroom: India Trade, Export & Shipping Updates";
const DESCRIPTION =
    "News and insights on India's cross-border trade, export policy, logistics and shipping, gathered for international shoppers and businesses buying from India.";

// noindex (owner decision, 29 December 2026): the articles come from other
// publishers. Visitors can still open the page; it is left out of the sitemap.
export const metadata = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    noindex: true,
    ogHeadline: "India trade, export and shipping updates",
    ogEyebrow: "Ganges Newsroom",
});

export default function Page() {
    return (
        <>
            <JsonLd
                data={[
                    webPageSchema({ name: TITLE, description: DESCRIPTION, path: PATH, type: "CollectionPage" }),
                    breadcrumbSchema([{ name: "Newsroom", path: PATH }]),
                ]}
            />
            <NewsroomPage />
        </>
    );
}
