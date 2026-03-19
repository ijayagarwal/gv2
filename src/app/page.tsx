import { HeroSection } from "@/components/hero-section";
import { ContentSection } from "@/components/content-section";
import { LogoMarquee } from "@/components/logo-marquee";
import { DashboardPreview } from "@/components/dashboard-preview";
import { HowItWorks } from "@/components/how-it-works";
import { StatsSection } from "@/components/stats-section";
import { TestimonialsSection } from "@/components/testimonials-section";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <HeroSection />
      <LogoMarquee />
      <DashboardPreview />
      <HowItWorks />
      <StatsSection />
      <TestimonialsSection />
      <ContentSection />
    </main>
  );
}
