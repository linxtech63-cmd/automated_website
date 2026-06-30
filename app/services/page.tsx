import { FinalCTA } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { PAGE_DESCRIPTIONS } from "@/lib/constants";
import { pageIntros } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Services",
  description: PAGE_DESCRIPTIONS.services,
  path: "/services"
});

export default function ServicesPage() {
  return (
    <>
      <PageHero {...pageIntros.services} />
      <ServicesGrid showHeading={false} />
      <FinalCTA />
    </>
  );
}
