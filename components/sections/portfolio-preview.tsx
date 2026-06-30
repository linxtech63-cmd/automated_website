import { PortfolioCard } from "@/components/cards/portfolio-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { portfolioCards } from "@/lib/content";

type PortfolioPreviewProps = {
  limit?: number;
  showHeading?: boolean;
};

export function PortfolioPreview({ limit, showHeading = true }: PortfolioPreviewProps) {
  const visibleProjects = typeof limit === "number" ? portfolioCards.slice(0, limit) : portfolioCards;

  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <Container>
        {showHeading ? (
          <SectionHeading
            eyebrow="Featured Portfolio"
            title="Representative project examples for common estimating scopes"
            description="Explore residential, commercial, retail, industrial, restaurant, and institutional estimate examples."
          />
        ) : null}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 3) * 0.05}>
              <PortfolioCard project={project} />
            </Reveal>
          ))}
        </div>
        {limit ? (
          <div className="mt-10 text-center">
            <ButtonLink href="/portfolio" variant="secondary">
              View Portfolio
            </ButtonLink>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
