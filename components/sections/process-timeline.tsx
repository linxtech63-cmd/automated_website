import { Container } from "@/components/ui/container";
import { IconBox } from "@/components/ui/icon-box";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/lib/content";

export function ProcessTimeline() {
  return (
    <section className="bg-slate-950 py-16 text-white md:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-300">Simple Process</span>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight md:text-4xl">From uploaded plans to estimate delivery</h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            The process is designed to keep scope, timing, and expectations clear before estimating work begins.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-6">
          {processSteps.map((step, index) => (
            <Reveal key={step.title} delay={(index % 6) * 0.04}>
              <article className="relative h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
                <span className="absolute right-5 top-5 font-heading text-3xl font-bold text-white/10">{String(index + 1).padStart(2, "0")}</span>
                <IconBox name={step.icon} className="bg-white/10 text-amber-300" />
                <h3 className="mt-5 text-base font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
