import { CheckCircle2 } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import type { PricingPlan } from "@/lib/content";
import { cn } from "@/lib/utils";

type PricingCardProps = {
  plan: PricingPlan;
};

export function PricingCard({ plan }: PricingCardProps) {
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm",
        plan.highlighted ? "border-blue-600 shadow-soft ring-1 ring-blue-600/20" : "border-slate-200"
      )}
    >
      {plan.highlighted ? (
        <span className="mb-4 inline-flex w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">Most flexible</span>
      ) : null}
      <h3 className="font-heading text-xl font-bold text-slate-900">{plan.name}</h3>
      <p className="mt-3 text-3xl font-bold tracking-tight text-slate-950">{plan.price}</p>
      <p className="mt-3 text-sm leading-6 text-slate-600">{plan.description}</p>
      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm leading-6 text-slate-700">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <ButtonLink href="/get-estimate" variant={plan.highlighted ? "primary" : "secondary"} className="mt-8 w-full">
        {plan.cta}
      </ButtonLink>
    </article>
  );
}
