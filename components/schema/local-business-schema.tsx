import { businessInfo } from "@/lib/content";
import { absoluteUrl } from "@/lib/utils";

export function LocalBusinessSchema() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${businessInfo.domain}/#localbusiness`,
    name: businessInfo.name,
    url: businessInfo.domain,
    telephone: businessInfo.phone,
    email: businessInfo.email,
    logo: absoluteUrl(businessInfo.domain, businessInfo.logo),
    image: absoluteUrl(businessInfo.domain, businessInfo.image),
    description: businessInfo.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessInfo.streetAddress,
      addressLocality: businessInfo.city,
      addressRegion: businessInfo.region,
      postalCode: businessInfo.postalCode,
      addressCountry: businessInfo.country
    },
    areaServed: businessInfo.areaServed.map((area) => ({
      "@type": "Country",
      name: area
    })),
    makesOffer: {
      "@type": "OfferCatalog",
      name: "Construction estimating services",
      itemListElement: [
        "Construction estimating",
        "Material takeoff",
        "Quantity takeoff",
        "Bid preparation",
        "Outsourced estimating support"
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name
        }
      }))
    }
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
