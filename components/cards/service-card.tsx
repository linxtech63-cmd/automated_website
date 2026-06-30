import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { IconBox } from "@/components/ui/icon-box";
import type { Service } from "@/lib/content";

type ServiceCardProps = {
  service: Service;
  href?: string;
};

export function ServiceCard({ service, href = `/services#${service.slug}` }: ServiceCardProps) {
  return (
    <article
      id={service.slug}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <IconBox name={service.icon} />
      <h3 className="mt-5 text-lg font-semibold text-slate-900">{service.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{service.description}</p>
      <Link href={href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition group-hover:text-blue-800">
        Learn More
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </article>
  );
}
