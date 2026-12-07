import HowItWorksPage from "@/components/pages/how-it-works-page";
import { JsonLd } from "@/components/seo/json-ld";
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

// Step wording mirrors the visible steps on the page (numbers that conflict
// elsewhere on the site, like savings % and transit days, are left out).
const STEPS = [
    { name: "Sign up", text: "Create a free Ganges account and instantly get your own unique virtual Indian address with a locker number." },
    { name: "Shop", text: "Shop from Myntra, Amazon.in, Flipkart or any Indian store and use your Ganges address at checkout." },
    { name: "Store and consolidate", text: "Ganges receives your packages, inspects them and combines multiple boxes into one shipment to cut shipping cost." },
    { name: "Ship worldwide", text: "Choose your carrier and Ganges ships the consolidated parcel to your doorstep." },
];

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
                        steps: STEPS,
                    }),
                    ...CORE_SERVICES.filter((s) => s.path === PATH).map(serviceSchema),
                ]}
            />
            <HowItWorksPage />
        </>
    );
}
