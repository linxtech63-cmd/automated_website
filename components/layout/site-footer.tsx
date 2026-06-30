import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { businessInfo, footerLinks } from "@/lib/content";
import { formatPhoneHref } from "@/lib/utils";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl bg-white">
                <Image src={businessInfo.logo} alt="Devigital Systems LLC logo" fill sizes="48px" className="object-contain p-1" />
              </span>
              <span className="font-heading text-lg font-bold">{businessInfo.name}</span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">{businessInfo.shortDescription}</p>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <a href={formatPhoneHref(businessInfo.phone)} className="flex items-center gap-3 transition hover:text-white">
                <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
                {businessInfo.phone}
              </a>
              <a href={`mailto:${businessInfo.email}`} className="flex items-center gap-3 break-words transition hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                {businessInfo.email}
              </a>
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                {businessInfo.address}
              </p>
            </div>
            <ButtonLink href="/get-estimate" className="mt-7" variant="primary">
              Get Estimate
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-200">Quick Links</h2>
            <ul className="mt-5 space-y-3">
              {footerLinks.quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-slate-300 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-200">Services</h2>
            <ul className="mt-5 space-y-3">
              {footerLinks.services.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-slate-300 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-200">Resources</h2>
            <ul className="mt-5 space-y-3">
              {footerLinks.resources.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-slate-300 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-7 text-slate-400">
              Share your drawings and bid deadline to receive a scope review, quote, and timeline before estimating begins.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-slate-400">
          <p>Copyright {year} {businessInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
