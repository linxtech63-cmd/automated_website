import { FinalCTA } from "@/components/sections/final-cta";
import { IndustriesGrid } from "@/components/sections/industries-grid";
import { PageHero } from "@/components/sections/page-hero";
import { PAGE_DESCRIPTIONS } from "@/lib/constants";
import { pageIntros } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Industries",
  description: PAGE_DESCRIPTIONS.industries,
  path: "/industries"
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero {...pageIntros.industries} />
      <IndustriesGrid showHeading={false} />
      <FinalCTA />
    </>
  );
}
