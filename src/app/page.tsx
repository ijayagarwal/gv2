import { HeroSection } from "@/components/hero-section";
import { ContentSection } from "@/components/content-section";
import { LogoMarquee } from "@/components/logo-marquee";
import { DashboardPreview } from "@/components/dashboard-preview";
import { MarketplaceComingSoon } from "@/components/marketplace-coming-soon";
import { HowItWorks } from "@/components/how-it-works";
import { SourcingSection } from "@/components/sourcing-section";
import { StatsSection } from "@/components/stats-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { JsonLd } from "@/components/seo/json-ld";
import { HomeKnowledge } from "@/components/content/knowledge-sections";
import { buildMetadata } from "@/lib/seo";
import { CORE_SERVICES, serviceSchema, webPageSchema, websiteSchema } from "@/lib/schema";

const TITLE = "Shop from India, Ship Worldwide & Source in India | Ganges";
const DESCRIPTION =
    "Get a free Indian address, shop Amazon.in, Myntra, Flipkart and any Indian store, and ship worldwide with parcel consolidation. Plus a sourcing agent in India.";

export const metadata = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: "/",
    ogHeadline: "Shop from India. Ship worldwide.",
    ogEyebrow: "Free Indian address · Sourcing agent in India",
});

export default function Home() {
    return (
        <main className="flex flex-col min-h-screen">
            <JsonLd
                data={[
                    websiteSchema(),
                    webPageSchema({ name: TITLE, description: DESCRIPTION, path: "/" }),
                    ...CORE_SERVICES.map(serviceSchema),
                ]}
            />
            <HeroSection />
            <LogoMarquee />
            <DashboardPreview />
            <MarketplaceComingSoon />
            <HowItWorks />
            <SourcingSection />
            <StatsSection />
            <TestimonialsSection />
            <HomeKnowledge />
            <ContentSection />
        </main>
    );
}
