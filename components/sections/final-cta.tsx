import { ArrowRight, UploadCloud } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function FinalCTA() {
  return (
    <section className="bg-slate-950 py-16 text-white md:py-24">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-300">Ready To Price The Scope?</span>
          <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight md:text-5xl">
            Upload your plans and get a clear estimating path.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Send drawings, blueprints, markups, PDFs, or project notes. Devigital Systems LLC will review the scope and respond with quote and timeline details.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/get-estimate">
              <UploadCloud className="h-4 w-4" aria-hidden="true" />
              Get Free Estimate
            </ButtonLink>
            <ButtonLink href="/samples" variant="secondary">
              View Samples
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
