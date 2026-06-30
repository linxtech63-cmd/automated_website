import { ServiceCard } from "@/components/cards/service-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/content";

type ServicesGridProps = {
  limit?: number;
  showHeading?: boolean;
};

export function ServicesGrid({ limit, showHeading = true }: ServicesGridProps) {
  const visibleServices = typeof limit === "number" ? services.slice(0, limit) : services;

  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <Container>
        {showHeading ? (
          <SectionHeading
            eyebrow="Estimating Services"
            title="Construction estimating and takeoff support across every major scope"
            description="Choose focused trade support, full project estimates, material takeoffs, or recurring outsourced estimating capacity."
          />
        ) : null}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {visibleServices.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 4) * 0.04}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
        {limit ? (
          <div className="mt-10 text-center">
            <ButtonLink href="/services" variant="secondary">
              View All Services
            </ButtonLink>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
