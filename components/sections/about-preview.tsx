import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

import { BadgePill } from "@/components/ui/badge-pill";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { aboutPreview } from "@/lib/content";

export function AboutPreview() {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-soft">
            <Image src={aboutPreview.image.src} alt={aboutPreview.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <BadgePill>{aboutPreview.eyebrow}</BadgePill>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{aboutPreview.title}</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">{aboutPreview.description}</p>
          <ul className="mt-7 space-y-3">
            {aboutPreview.bullets.map((item) => (
              <li key={item} className="flex gap-3 text-sm font-medium text-slate-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/about">Learn About Us</ButtonLink>
            <ButtonLink href="/get-estimate" variant="secondary">
              Request Estimate
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
