import { TestimonialCard } from "@/components/cards/testimonial-card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/content";

export function TestimonialsSection() {
  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Client Feedback"
          title="What construction teams look for in estimating support"
          description="Clear reporting, responsive communication, and organized takeoffs give bid teams the support they need to move faster."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <Reveal key={`${testimonial.role}-${index}`} delay={(index % 4) * 0.04}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
