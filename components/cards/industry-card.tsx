import { IconBox } from "@/components/ui/icon-box";
import type { IconName } from "@/lib/content";

type IndustryCardProps = {
  industry: {
    title: string;
    description: string;
    icon: IconName;
  };
};

export function IndustryCard({ industry }: IndustryCardProps) {
  return (
    <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <IconBox name={industry.icon} />
      <h3 className="mt-5 text-lg font-semibold text-slate-900">{industry.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{industry.description}</p>
    </article>
  );
}
