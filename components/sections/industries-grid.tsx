import { IndustryCard } from "@/components/cards/industry-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { industries } from "@/lib/content";

type IndustriesGridProps = {
  showHeading?: boolean;
  compact?: boolean;
};

export function IndustriesGrid({ showHeading = true, compact = false }: IndustriesGridProps) {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        {showHeading ? (
          <SectionHeading
            eyebrow="Industries Served"
            title="Estimating support for the teams responsible for winning and delivering work"
            description="Devigital Systems LLC supports construction professionals across the USA with practical takeoff and estimating help."
          />
        ) : null}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {industries.map((industry, index) => (
            <Reveal key={industry.title} delay={(index % 4) * 0.04}>
              <IndustryCard industry={industry} />
            </Reveal>
          ))}
        </div>
        {compact ? (
          <div className="mt-10 text-center">
            <ButtonLink href="/industries" variant="secondary">
              View Industries
            </ButtonLink>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
