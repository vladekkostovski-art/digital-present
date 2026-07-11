import { SITE } from "./constants";

type JsonLd = Record<string, unknown>;

export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phone,
    logo: `${SITE.url}/logo/logo-color.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      postalCode: SITE.address.zip,
      addressLocality: SITE.address.city,
      addressCountry: SITE.address.country,
    },
    areaServed: "DE",
    priceRange: "€€",
  };
}

export function offerJsonLd(locale: string): JsonLd {
  const de = locale === "de";
  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: de
      ? "Professionelle One-Page Website für 0 €"
      : "Professional one-page website for €0",
    description: de
      ? "Website-Erstellung für 0 €. Hosting, Pflege, Updates, Sicherheit und Google Marketing für 99 €/Monat. Mindestlaufzeit 12 Monate."
      : "Website creation for €0. Hosting, maintenance, updates, security and Google marketing for €99/month. Minimum term 12 months.",
    price: String(SITE.price.monthly),
    priceCurrency: SITE.price.currency,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: String(SITE.price.monthly),
      priceCurrency: SITE.price.currency,
      unitText: de ? "Monat" : "month",
    },
    seller: { "@id": `${SITE.url}/#organization` },
    availability: "https://schema.org/InStock",
  };
}

export function faqJsonLd(
  items: { question: string; answer: string }[],
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer },
    })),
  };
}
