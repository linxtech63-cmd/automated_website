import { PricingCard } from "@/components/cards/pricing-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { pricingNote, pricingPlans } from "@/lib/content";

type PricingPreviewProps = {
  compact?: boolean;
};

export function PricingPreview({ compact = false }: PricingPreviewProps) {
  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Flexible estimating support for project-based and recurring needs"
          description="Pricing is content-driven and easy to update as scope, service packaging, or market requirements change."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.05}>
              <PricingCard plan={plan} />
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-slate-600">{pricingNote}</p>
        {compact ? (
          <div className="mt-10 text-center">
            <ButtonLink href="/pricing" variant="secondary">
              View Pricing Details
            </ButtonLink>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
