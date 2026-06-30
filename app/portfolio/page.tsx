import { FinalCTA } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { PortfolioPreview } from "@/components/sections/portfolio-preview";
import { PAGE_DESCRIPTIONS } from "@/lib/constants";
import { pageIntros } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Portfolio",
  description: PAGE_DESCRIPTIONS.portfolio,
  path: "/portfolio"
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero {...pageIntros.portfolio} />
      <PortfolioPreview showHeading={false} />
      <FinalCTA />
    </>
  );
}
