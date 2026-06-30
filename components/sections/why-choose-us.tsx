import { Container } from "@/components/ui/container";
import { IconBox } from "@/components/ui/icon-box";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { whyChooseUs } from "@/lib/content";

export function WhyChooseUs() {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A practical estimating partner for deadline-driven construction teams"
          description="Devigital Systems LLC focuses on organized scope, clear reporting, and responsive support so your team can stay competitive without extra estimating overhead."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {whyChooseUs.map((item, index) => (
            <Reveal key={item.title} delay={(index % 4) * 0.04}>
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <IconBox name={item.icon} className="bg-amber-100 text-amber-700" />
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
