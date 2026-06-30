import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import { BadgePill } from "@/components/ui/badge-pill";

type PortfolioCardProps = {
  project: {
    title: string;
    category: string;
    location: string;
    services: string[];
    summary: string;
    image: string;
    alt: string;
    href: string;
  };
};

export function PortfolioCard({ project }: PortfolioCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] bg-slate-100">
        <Image src={project.image} alt={project.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="p-6">
        <BadgePill tone="slate">{project.category}</BadgePill>
        <h3 className="mt-4 text-lg font-semibold text-slate-900">{project.title}</h3>
        <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          {project.location}
        </p>
        <p className="mt-4 text-sm leading-6 text-slate-600">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.services.map((service) => (
            <span key={service} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              {service}
            </span>
          ))}
        </div>
        <Link href={project.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition group-hover:text-blue-800">
          Request similar estimate
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
