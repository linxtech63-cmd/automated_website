import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LocalBusinessSchema } from "@/components/schema/local-business-schema";
import { DEFAULT_OG_IMAGE, PAGE_DESCRIPTIONS, SITE_URL } from "@/lib/constants";
import { businessInfo } from "@/lib/content";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${businessInfo.name} | Construction Estimating Services`,
    template: `%s | ${businessInfo.name}`
  },
  description: PAGE_DESCRIPTIONS.home,
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "256x256", type: "image/png" }
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }]
  },
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: businessInfo.name,
    title: `${businessInfo.name} | Construction Estimating Services`,
    description: PAGE_DESCRIPTIONS.home,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Devigital Systems LLC construction estimating services"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${businessInfo.name} | Construction Estimating Services`,
    description: PAGE_DESCRIPTIONS.home,
    images: [DEFAULT_OG_IMAGE]
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <LocalBusinessSchema />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
