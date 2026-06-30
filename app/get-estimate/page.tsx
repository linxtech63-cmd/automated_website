import { CheckCircle2, Clock3, FileText, UploadCloud } from "lucide-react";

import { EstimateForm } from "@/components/forms/estimate-form";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { PAGE_DESCRIPTIONS } from "@/lib/constants";
import { estimatePageContent, pageIntros, processSteps } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Get Free Estimate",
  description: PAGE_DESCRIPTIONS.estimate,
  path: "/get-estimate"
});

export default function GetEstimatePage() {
  return (
    <>
      <PageHero {...pageIntros.getEstimate} />
      <section className="bg-slate-50 py-16 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <div className="mb-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <p className="text-sm leading-7 text-blue-950">{estimatePageContent.reassurance}</p>
            </div>
            <EstimateForm />
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <UploadCloud className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-heading text-xl font-bold text-slate-900">What to upload</h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Upload plans, blueprints, markups, PDFs, or related project documents.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Clock3 className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-heading text-xl font-bold text-slate-900">Response expectations</h2>
              </div>
              <ul className="mt-5 space-y-3">
                {estimatePageContent.expectations.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-heading text-xl font-bold text-slate-900">Process reminder</h2>
              </div>
              <ol className="mt-5 space-y-3">
                {processSteps.slice(0, 4).map((step, index) => (
                  <li key={step.title} className="flex gap-3 text-sm leading-6 text-slate-700">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                      {index + 1}
                    </span>
                    {step.title}
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
