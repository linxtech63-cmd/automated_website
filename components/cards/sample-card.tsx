import Image from "next/image";
import { Download, Eye } from "lucide-react";

import { BadgePill } from "@/components/ui/badge-pill";
import type { ImageCard } from "@/lib/content";

type SampleCardProps = {
  sample: ImageCard;
};

export function SampleCard({ sample }: SampleCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] bg-slate-100">
        <Image src={sample.image} alt={sample.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <BadgePill tone="blue">{sample.category}</BadgePill>
        <h3 className="mt-4 text-lg font-semibold text-slate-900">{sample.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{sample.description}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <a
            href={sample.image}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            Preview
          </a>
          {/* Replace-before-launch: connect this placeholder button to an approved sample PDF when available. */}
          <button
            type="button"
            disabled
            title="Sample PDF placeholder"
            className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download
          </button>
        </div>
      </div>
    </article>
  );
}
