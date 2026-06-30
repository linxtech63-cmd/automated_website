import { Phone } from "lucide-react";

import { businessInfo } from "@/lib/content";
import { formatPhoneHref } from "@/lib/utils";

export function Topbar() {
  return (
    <div className="hidden border-b border-slate-200 bg-slate-950 text-white md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <a href={formatPhoneHref(businessInfo.phone)} className="inline-flex items-center gap-2 font-semibold transition hover:text-amber-300">
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          {businessInfo.phone}
        </a>
        <p className="text-slate-200">{businessInfo.serviceNote}</p>
        <p className="text-slate-300">{businessInfo.trustLine}</p>
      </div>
    </div>
  );
}
