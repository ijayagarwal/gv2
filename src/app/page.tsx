import { HeroSection } from "@/components/hero-section";
import { ContentSection } from "@/components/content-section";
import { LogoMarquee } from "@/components/logo-marquee";
import { DashboardPreview } from "@/components/dashboard-preview";
import { MarketplaceComingSoon } from "@/components/marketplace-coming-soon";
import { HowItWorks } from "@/components/how-it-works";
import { SourcingSection } from "@/components/sourcing-section";
import { StatsSection } from "@/components/stats-section";
import { TestimonialsSection } from "@/components/testimonials-section";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <HeroSection />
      <LogoMarquee />
      <DashboardPreview />
      <MarketplaceComingSoon />
      <HowItWorks />
      <SourcingSection />
      <StatsSection />
      <TestimonialsSection />
      <ContentSection />
    </main>
  );
}
