import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileSpreadsheet } from "lucide-react";

import { BadgePill } from "@/components/ui/badge-pill";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { heroContent } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <BadgePill>{heroContent.eyebrow}</BadgePill>
          <h1 className="mt-6 max-w-3xl font-heading text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {heroContent.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">{heroContent.subheadline}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href={heroContent.primaryCta.href}>
              {heroContent.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={heroContent.secondaryCta.href} variant="secondary">
              {heroContent.secondaryCta.label}
            </ButtonLink>
          </div>
          <Link href={heroContent.tertiaryCta.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800">
            {heroContent.tertiaryCta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <div className="mt-8 flex flex-wrap gap-3">
            {heroContent.badges.map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-500" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative">
          <div className="relative rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-xl">
            <div className="relative aspect-[1.12] overflow-hidden rounded-2xl bg-white">
              <Image
                src={heroContent.image.src}
                alt={heroContent.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -left-2 top-8 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-soft sm:block">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Bid package</p>
              <p className="mt-1 font-heading text-2xl font-bold text-slate-950">42 hrs</p>
              <p className="mt-1 text-xs text-slate-500">target turnaround</p>
            </div>
            <div className="absolute -bottom-5 right-4 max-w-[15rem] rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Estimate preview</p>
                  <p className="text-xs text-slate-500">quantities, units, costs</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
