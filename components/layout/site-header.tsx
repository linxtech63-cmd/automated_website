import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";

import { MobileNav } from "@/components/layout/mobile-nav";
import { Topbar } from "@/components/layout/topbar";
import { ButtonLink } from "@/components/ui/button";
import { businessInfo, navItems } from "@/lib/content";
import { formatPhoneHref } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <Topbar />
      <div className="relative border-b border-slate-200">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex min-w-0 shrink-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <Image src={businessInfo.logo} alt="Devigital Systems LLC logo" fill sizes="48px" className="object-contain p-1" priority />
            </span>
            <span className="truncate font-heading text-base font-bold tracking-tight text-slate-950 sm:text-lg xl:max-w-[13.5rem]">
              {businessInfo.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-4 xl:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-semibold text-slate-700 transition hover:text-blue-700">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 xl:flex">
            <a href={formatPhoneHref(businessInfo.phone)} className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-slate-800 transition hover:text-blue-700">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {businessInfo.phone}
            </a>
            <ButtonLink href="/get-estimate">Get Free Estimate</ButtonLink>
          </div>

          <MobileNav navItems={navItems} phone={businessInfo.phone} />
        </div>
      </div>
    </header>
  );
}
