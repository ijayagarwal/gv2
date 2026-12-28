import SourcingPage from "@/components/pages/sourcing-page";
import { JsonLd } from "@/components/seo/json-ld";
import { SourcingKnowledge } from "@/components/content/knowledge-sections";
import { SOURCING_STEPS } from "@/content/sourcing";
import { buildMetadata } from "@/lib/seo";
import { CORE_SERVICES, breadcrumbSchema, howToSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { SOURCING_FEE_FIRST_ORDER, SOURCING_FEE_REPEAT_ORDER } from "@/lib/site-config";

const PATH = "/sourcing";
const TITLE = "Sourcing Agent in India with Clear Fees | Ganges";
const DESCRIPTION =
    `Ganges is your sourcing agent in India. We find vendors, negotiate prices, check quality and ship worldwide. ` +
    `Clear fee: ${SOURCING_FEE_FIRST_ORDER}% on your first order, ${SOURCING_FEE_REPEAT_ORDER}% after that.`;

export const metadata = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    ogHeadline: "Your trusted sourcing agent in India",
    ogEyebrow: "Sourcing & custom manufacturing",
});

// Same steps as the "How Sourcing Works" section shown on the page.
const STEPS = SOURCING_STEPS.map((s) => ({ name: s.title, text: s.desc }));

// The fee is added to this page's Service structured data only; the shared
// CORE_SERVICES descriptions used on other pages stay as they are.
const FEE_SENTENCE = `Fee: ${SOURCING_FEE_FIRST_ORDER}% of the product cost on the first order and ${SOURCING_FEE_REPEAT_ORDER}% from the second order onwards; shipping, duties and taxes are billed separately.`;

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
                    ...CORE_SERVICES.filter((s) => s.path === PATH).map((s) =>
                        serviceSchema({ ...s, description: `${s.description} ${FEE_SENTENCE}` }),
                    ),
                ]}
            />
            {/* Built without RESEND_API_KEY, the page has no form: it could not deliver anything. */}
            <SourcingPage enquiryForm={Boolean(process.env.RESEND_API_KEY?.trim())}>
                <SourcingKnowledge />
            </SourcingPage>
        </>
    );
}
