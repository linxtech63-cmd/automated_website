import type { Metadata } from "next";

import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/constants";
import { businessInfo } from "@/lib/content";

type CreatePageMetadataArgs = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({ title, description, path }: CreatePageMetadataArgs): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      siteName: businessInfo.name,
      title: `${title} | ${businessInfo.name}`,
      description,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${businessInfo.name} construction estimating services`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${businessInfo.name}`,
      description,
      images: [DEFAULT_OG_IMAGE]
    }
  };
}
