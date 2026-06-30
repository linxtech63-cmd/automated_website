import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type BadgePillProps = {
  children: ReactNode;
  className?: string;
  tone?: "amber" | "blue" | "slate" | "teal";
};

const toneClasses = {
  amber: "bg-amber-100 text-amber-800",
  blue: "bg-blue-50 text-blue-700",
  slate: "bg-slate-100 text-slate-700",
  teal: "bg-teal-50 text-teal-700"
};

export function BadgePill({ children, className, tone = "amber" }: BadgePillProps) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold", toneClasses[tone], className)}>
      {children}
    </span>
  );
}
