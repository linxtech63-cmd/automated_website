"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { ButtonLink } from "@/components/ui/button";
import type { NavItem } from "@/lib/content";
import { formatPhoneHref } from "@/lib/utils";

type MobileNavProps = {
  navItems: NavItem[];
  phone: string;
};

export function MobileNav({ navItems, phone }: MobileNavProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
      </button>

      {isOpen ? (
        <div className="absolute left-0 right-0 top-full border-b border-slate-200 bg-white shadow-xl">
          <nav className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:px-6 lg:px-8" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    isActive
                      ? "rounded-xl bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700"
                      : "rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
            <a href={formatPhoneHref(phone)} className="mt-2 inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {phone}
            </a>
            <ButtonLink href="/get-estimate" className="mt-2">
              Get Free Estimate
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
