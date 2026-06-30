import { FAQSchema } from "@/components/schema/faq-schema";
import { AboutPreview } from "@/components/sections/about-preview";
import { FAQPreview } from "@/components/sections/faq-preview";
import { FinalCTA } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { IndustriesGrid } from "@/components/sections/industries-grid";
import { PortfolioPreview } from "@/components/sections/portfolio-preview";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { SamplesPreview } from "@/components/sections/samples-preview";
import { ServicesGrid } from "@/components/sections/services-grid";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TrustBadges } from "@/components/sections/trust-badges";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { PAGE_DESCRIPTIONS } from "@/lib/constants";
import { faqItems } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Construction Estimating & Material Takeoff Services",
  description: PAGE_DESCRIPTIONS.home,
  path: "/"
});

export default function HomePage() {
  return (
    <>
      <FAQSchema items={faqItems.slice(0, 5)} />
      <Hero />
      <TrustBadges />
      <AboutPreview />
      <ServicesGrid limit={8} />
      <WhyChooseUs />
      <ProcessTimeline />
      <SamplesPreview limit={3} />
      <PricingPreview compact />
      <PortfolioPreview limit={3} />
      <IndustriesGrid compact />
      <TestimonialsSection />
      <FAQPreview limit={5} />
      <FinalCTA />
    </>
  );
}
