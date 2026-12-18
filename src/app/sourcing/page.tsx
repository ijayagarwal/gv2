import SourcingPage from "@/components/pages/sourcing-page";
import { JsonLd } from "@/components/seo/json-ld";
import { SourcingKnowledge } from "@/components/content/knowledge-sections";
import { SOURCING_PROCESS } from "@/content/sourcing";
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

// Same steps as the "How Sourcing Works" section shown on the page.
const STEPS = SOURCING_PROCESS.map((s) => ({ name: s.title, text: s.desc }));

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
            <SourcingPage>
                <SourcingKnowledge />
            </SourcingPage>
        </>
    );
}
