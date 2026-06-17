import { SITE_URL } from "./site";
import { MARKETPLACE_NAMES_SHORT } from "./marketplaces";
import {
  PHONE_E164,
  EMAIL,
  TELEGRAM_HREF,
  WHATSAPP_HREF,
  ADDRESS_STREET,
  ADDRESS_REGION,
  GEO_LAT,
  GEO_LNG,
} from "./contacts";

import { WORK_OPEN, WORK_CLOSE } from "./work-hours";

export const ORG_ID = `${SITE_URL}/#organization`;

const WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/** Organization + LocalBusiness (fulfillment / logistics company) */
export const organizationSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": ORG_ID,
  name: "Биврёст",
  legalName: "ООО «Биврёст»",
  url: SITE_URL,
  telephone: PHONE_E164,
  email: EMAIL,
  description:
    `Фулфилмент для маркетплейсов: склад в\u00A0Московской области, байер в\u00A0Китае, маркировка «Честный ЗНАК», доставка на\u00A0${MARKETPLACE_NAMES_SHORT}.`,
  priceRange: "₽₽",
  areaServed: "RU",
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS_STREET.replace(/\u00A0/g, " "),
    addressLocality: ADDRESS_REGION.split(", ").pop() ?? ADDRESS_REGION,
    addressRegion: "Московская область",
    addressCountry: "RU",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: GEO_LAT,
    longitude: GEO_LNG,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: WEEK,
      opens: `${String(WORK_OPEN.hour).padStart(2, "0")}:${String(WORK_OPEN.minute).padStart(2, "0")}`,
      closes: `${String(WORK_CLOSE.hour).padStart(2, "0")}:${String(WORK_CLOSE.minute).padStart(2, "0")}`,
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: PHONE_E164,
    contactType: "sales",
    areaServed: "RU",
    availableLanguage: ["Russian"],
  },
  sameAs: [TELEGRAM_HREF, WHATSAPP_HREF],
  makesOffer: [
    "Фулфилмент для маркетплейсов",
    "Байер в Китае",
    "Маркировка товаров",
    "Складское хранение",
  ].map((name) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name },
  })),
};

/** Service schema with a price range, linked to the organization */
export function serviceSchema(opts: {
  name: string;
  description: string;
  serviceType: string;
  url: string;
  lowPrice: string;
  highPrice?: string;
  priceCurrency?: string;
}): Record<string, unknown> {
  const currency = opts.priceCurrency ?? "RUB";
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: `${SITE_URL}${opts.url}`,
    areaServed: "RU",
    provider: { "@id": ORG_ID },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: currency,
      lowPrice: opts.lowPrice,
      ...(opts.highPrice ? { highPrice: opts.highPrice } : {}),
    },
  };
}

export type FaqItem = { question: string; answer: string };

export function faqSchema(items: FaqItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
