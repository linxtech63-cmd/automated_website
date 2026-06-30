import { SampleCard } from "@/components/cards/sample-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { sampleCards } from "@/lib/content";

type SamplesPreviewProps = {
  limit?: number;
  showHeading?: boolean;
};

export function SamplesPreview({ limit, showHeading = true }: SamplesPreviewProps) {
  const visibleSamples = typeof limit === "number" ? sampleCards.slice(0, limit) : sampleCards;

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        {showHeading ? (
          <SectionHeading
            eyebrow="Sample Previews"
            title="Estimate previews built for fast review"
            description="These original previews show the intended structure for quantity, unit, cost, and scope-note reporting."
          />
        ) : null}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleSamples.map((sample, index) => (
            <Reveal key={sample.title} delay={(index % 3) * 0.05}>
              <SampleCard sample={sample} />
            </Reveal>
          ))}
        </div>
        {limit ? (
          <div className="mt-10 text-center">
            <ButtonLink href="/samples" variant="secondary">
              View Sample Estimates
            </ButtonLink>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
