import { FinalCTA } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { PAGE_DESCRIPTIONS } from "@/lib/constants";
import { pageIntros } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Pricing",
  description: PAGE_DESCRIPTIONS.pricing,
  path: "/pricing"
});

export default function PricingPage() {
  return (
    <>
      <PageHero {...pageIntros.pricing} />
      <PricingPreview />
      <FinalCTA />
    </>
  );
}
