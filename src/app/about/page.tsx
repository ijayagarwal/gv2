import AboutPage from "@/components/pages/about-page";
import { JsonLd } from "@/components/seo/json-ld";
import { CompanyFacts } from "@/components/content/company-facts";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const PATH = "/about";
const TITLE = "About Ganges: India-to-World Shopping & Sourcing, Jaipur & Delhi";
const DESCRIPTION =
    "Ganges connects India's marketplaces, artisans and makers with buyers worldwide. Learn who we are, what we do and how to reach our team in Jaipur and Delhi.";

export const metadata = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    ogHeadline: "Bridging the world to the soul of India",
    ogEyebrow: "About Ganges",
});

export default function Page() {
    return (
        <>
            <JsonLd
                data={[
                    webPageSchema({ name: TITLE, description: DESCRIPTION, path: PATH, type: "AboutPage" }),
                    breadcrumbSchema([{ name: "About Us", path: PATH }]),
                ]}
            />
            <AboutPage>
                <CompanyFacts />
            </AboutPage>
        </>
    );
}
