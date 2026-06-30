import { BadgePill } from "@/components/ui/badge-pill";
import { Container } from "@/components/ui/container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="border-b border-slate-200 bg-slate-50 py-16 md:py-20">
      <Container>
        <div className="max-w-4xl">
          <BadgePill>{eyebrow}</BadgePill>
          <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{description}</p>
        </div>
      </Container>
    </section>
  );
}
