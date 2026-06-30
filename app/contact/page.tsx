import type { ReactNode } from "react";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { PAGE_DESCRIPTIONS } from "@/lib/constants";
import { contactDetails, pageIntros } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";
import { formatPhoneHref } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "Contact",
  description: PAGE_DESCRIPTIONS.contact,
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      <PageHero {...pageIntros.contact} />
      <section className="bg-slate-50 py-16 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="space-y-5">
            <InfoCard icon={<Phone className="h-5 w-5" aria-hidden="true" />} title="Phone">
              <a href={formatPhoneHref(contactDetails.phone)} className="font-semibold text-blue-700 transition hover:text-blue-800">
                {contactDetails.phone}
              </a>
            </InfoCard>
            <InfoCard icon={<Mail className="h-5 w-5" aria-hidden="true" />} title="Email">
              <a href={`mailto:${contactDetails.email}`} className="break-words font-semibold text-blue-700 transition hover:text-blue-800">
                {contactDetails.email}
              </a>
            </InfoCard>
            <InfoCard icon={<MapPin className="h-5 w-5" aria-hidden="true" />} title="Address">
              <p>{contactDetails.address}</p>
            </InfoCard>
            <InfoCard icon={<Clock3 className="h-5 w-5" aria-hidden="true" />} title="Business Hours">
              <ul className="space-y-1">
                {contactDetails.hours.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </InfoCard>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-slate-900">{contactDetails.serviceNote}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{contactDetails.responseExpectation}</p>
            </div>
          </aside>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}

function InfoCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">{icon}</span>
        <h2 className="font-heading text-lg font-bold text-slate-900">{title}</h2>
      </div>
      <div className="mt-4 text-sm leading-6 text-slate-600">{children}</div>
    </div>
  );
}
