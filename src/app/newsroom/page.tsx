import NewsroomPage from "@/components/pages/newsroom-page";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const PATH = "/newsroom";
const TITLE = "Ganges Newsroom: India Trade, Export & Shipping Updates";
const DESCRIPTION =
    "News and insights on India's cross-border trade, export policy, logistics and shipping, gathered for international shoppers and businesses buying from India.";

// TODO(owner): articles here load client-side from third-party news, so the
// page has little crawlable content of its own. See seo/AUDIT.md §7 — the
// recommendation is noindex until it carries original Ganges updates.
export const metadata = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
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
