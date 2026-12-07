import HowItWorksPage from "@/components/pages/how-it-works-page";
import { JsonLd } from "@/components/seo/json-ld";
import { ShippingKnowledge } from "@/components/content/knowledge-sections";
import { SHIPPING_STEPS } from "@/content/shipping";
import { buildMetadata } from "@/lib/seo";
import { CORE_SERVICES, breadcrumbSchema, howToSchema, serviceSchema, webPageSchema } from "@/lib/schema";

const PATH = "/how-it-works";
const TITLE = "How Ganges Works: Shop Indian Stores, Ship Worldwide";
const DESCRIPTION =
    "Get a free virtual Indian address, shop any Indian store, and Ganges receives, inspects and consolidates your parcels, then ships them to your door worldwide.";

export const metadata = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    ogHeadline: "How shopping from India works with Ganges",
    ogEyebrow: "4 simple steps",
});


export default function Page() {
    return (
        <>
            <JsonLd
                data={[
                    webPageSchema({ name: TITLE, description: DESCRIPTION, path: PATH }),
                    breadcrumbSchema([{ name: "How It Works", path: PATH }]),
                    howToSchema({
                        name: "How to shop from India and ship internationally with Ganges",
                        description: DESCRIPTION,
                        path: PATH,
                        steps: [...SHIPPING_STEPS],
                    }),
                    ...CORE_SERVICES.filter((s) => s.path === PATH).map(serviceSchema),
                ]}
            />
            <HowItWorksPage>
                <ShippingKnowledge />
            </HowItWorksPage>
        </>
    );
}
