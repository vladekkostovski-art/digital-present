export const SITE = {
  name: "Digital-Present",
  domain: "digital-present.de",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://digital-present.de",
  email: "hallo@digital-present.de",
  phone: "+49 89 000 000 00",
  address: {
    street: "Musterstraße 1",
    zip: "80331",
    city: "München",
    country: "DE",
  },
  price: { website: 0, monthly: 99, currency: "EUR", minTermMonths: 12 },
} as const;

export const NAV_SECTIONS = [
  "offer",
  "services",
  "portfolio",
  "process",
  "faq",
  "contact",
] as const;

export type NavSection = (typeof NAV_SECTIONS)[number];
