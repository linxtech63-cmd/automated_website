import { FinalCTA } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { SamplesPreview } from "@/components/sections/samples-preview";
import { PAGE_DESCRIPTIONS } from "@/lib/constants";
import { pageIntros } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Sample Estimates",
  description: PAGE_DESCRIPTIONS.samples,
  path: "/samples"
});

export default function SamplesPage() {
  return (
    <>
      <PageHero {...pageIntros.samples} />
      <SamplesPreview showHeading={false} />
      <FinalCTA />
    </>
  );
}
