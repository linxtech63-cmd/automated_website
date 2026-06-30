import { Container } from "@/components/ui/container";
import { IconBox } from "@/components/ui/icon-box";
import { Reveal } from "@/components/ui/reveal";
import { trustBadges } from "@/lib/content";

export function TrustBadges() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-10">
      <Container>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {trustBadges.map((badge, index) => (
            <Reveal key={badge.label} delay={index * 0.04}>
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start gap-4">
                  <IconBox name={badge.icon} className="h-11 w-11 shrink-0" iconClassName="h-5 w-5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{badge.label}</p>
                    <h2 className="mt-1 text-lg font-semibold text-slate-950">{badge.value}</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{badge.description}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
