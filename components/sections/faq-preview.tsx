import { FAQAccordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqItems } from "@/lib/content";

type FAQPreviewProps = {
  limit?: number;
  showMoreLink?: boolean;
};

export function FAQPreview({ limit, showMoreLink = true }: FAQPreviewProps) {
  const visibleFaqs = typeof limit === "number" ? faqItems.slice(0, limit) : faqItems;

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Answers before you send the drawings"
          description="Common questions about turnaround, files, trade scopes, revisions, pricing, confidentiality, and getting started."
        />
        <Reveal className="mx-auto mt-12 max-w-4xl">
          <FAQAccordion items={visibleFaqs} />
        </Reveal>
        {showMoreLink ? (
          <div className="mt-10 text-center">
            <ButtonLink href="/faq" variant="secondary">
              View All FAQs
            </ButtonLink>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
