import { Star } from "lucide-react";

type TestimonialCardProps = {
  testimonial: {
    name: string;
    role: string;
    company: string;
    quote: string;
  };
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex gap-1 text-amber-500" aria-label="5 star placeholder rating">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
        ))}
      </div>
      <blockquote className="mt-5 text-sm leading-7 text-slate-700">"{testimonial.quote}"</blockquote>
      <div className="mt-6 border-t border-slate-100 pt-5">
        <p className="font-semibold text-slate-900">{testimonial.name}</p>
        <p className="mt-1 text-sm text-slate-500">
          {testimonial.role}, {testimonial.company}
        </p>
      </div>
    </article>
  );
}
