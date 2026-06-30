import { FAQSchema } from "@/components/schema/faq-schema";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { FAQAccordion } from "@/components/ui/accordion";
import { PAGE_DESCRIPTIONS } from "@/lib/constants";
import { faqItems, pageIntros } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "FAQ",
  description: PAGE_DESCRIPTIONS.faq,
  path: "/faq"
});

export default function FAQPage() {
  return (
    <>
      <FAQSchema items={faqItems} />
      <PageHero {...pageIntros.faq} />
      <section className="bg-white py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-4xl">
            <FAQAccordion items={faqItems} allowMultiple />
          </div>
        </Container>
      </section>
    </>
  );
}
