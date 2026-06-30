import { CheckCircle2 } from "lucide-react";

import { FinalCTA } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Container } from "@/components/ui/container";
import { IconBox } from "@/components/ui/icon-box";
import { Reveal } from "@/components/ui/reveal";
import { PAGE_DESCRIPTIONS } from "@/lib/constants";
import { aboutPageContent, pageIntros } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description: PAGE_DESCRIPTIONS.about,
  path: "/about"
});

export default function AboutPage() {
  return (
    <>
      <PageHero {...pageIntros.about} />
      <section className="bg-white py-16 md:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              { title: "Mission", text: aboutPageContent.mission },
              { title: "Who We Serve", text: aboutPageContent.whoWeServe },
              { title: "How We Help", text: aboutPageContent.contractorHelp }
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-heading text-xl font-bold text-slate-900">{item.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">Values</span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">The standards behind the estimating workflow</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {aboutPageContent.values.map((value, index) => (
              <Reveal key={value.title} delay={(index % 5) * 0.04}>
                <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <IconBox name={value.icon} />
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{value.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{value.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <ProcessTimeline />
      <FinalCTA />
    </>
  );
}
