import SourcingPage from "@/components/pages/sourcing-page";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo";
import { CORE_SERVICES, breadcrumbSchema, howToSchema, serviceSchema, webPageSchema } from "@/lib/schema";

const PATH = "/sourcing";
const TITLE = "Sourcing Agent in India for Custom & Bulk Orders | Ganges";
const DESCRIPTION =
    "Ganges is your sourcing agent in India: we find verified makers, negotiate local prices, get products custom-made, inspect every order and ship worldwide.";

export const metadata = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    ogHeadline: "Your trusted sourcing agent in India",
    ogEyebrow: "Sourcing & custom manufacturing",
});

// Mirrors the "How Sourcing Works" steps shown on the page.
const STEPS = [
    { name: "Share your requirement", text: "Send a photo, a link, a sketch or a description on WhatsApp, with quantity, budget and target date if you have them." },
    { name: "We source and quote", text: "Ganges shortlists verified makers across India, negotiates local pricing and sends a transparent quote, with samples where needed." },
    { name: "We craft and inspect", text: "Production runs to your specification — material, size, finish, branding and packaging — and every batch is inspected with photos shared before dispatch." },
    { name: "We consolidate and ship", text: "Goods from multiple suppliers become one consolidated shipment, with export paperwork handled and door-to-door delivery worldwide." },
];

export default function Page() {
    return (
        <>
            <JsonLd
                data={[
                    webPageSchema({ name: TITLE, description: DESCRIPTION, path: PATH }),
                    breadcrumbSchema([{ name: "Sourcing Agent", path: PATH }]),
                    howToSchema({
                        name: "How to source products from India with Ganges",
                        description: DESCRIPTION,
                        path: PATH,
                        steps: STEPS,
                    }),
                    ...CORE_SERVICES.filter((s) => s.path === PATH).map(serviceSchema),
                ]}
            />
            <SourcingPage />
        </>
    );
}
