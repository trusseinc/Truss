import type { Metadata } from "next";
import { plainText } from "@/components/content/RichText";
import type { ContentPage, Faq } from "@/lib/content/types";
import { APP_URL, CONTACT_EMAIL, SAME_AS, SITE_URL } from "@/lib/links";
import { PLANS, TRIAL_DAYS, YEARLY_DISCOUNT_PERCENT } from "@/lib/plans";

/** The plain-language summary shown near the top of every page, and quoted by answer engines. */
export const SUMMARY =
  "Truss is an iPhone and web app for contractors to send estimates, contracts and change orders for e-signature, and to invoice and get paid by card or bank.";

export const ORG_ID = `${SITE_URL}/#organization`;
export const SITE_ID = `${SITE_URL}/#website`;
export const APP_ID = `${SITE_URL}/#software`;

export const LOGO_URL = `${SITE_URL}/logo.png`;

/** Trusse, Inc., the company behind Truss. sameAs links are added in lib/links.ts once they exist. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Trusse, Inc.",
    alternateName: "Truss",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: LOGO_URL, width: 512, height: 512 },
    email: CONTACT_EMAIL,
    founder: [
      { "@type": "Person", name: "Devan Labbe", jobTitle: "CEO" },
      { "@type": "Person", name: "Shiwaum Khera", jobTitle: "CTO" },
    ],
    areaServed: { "@type": "Country", name: "United States" },
    ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    name: "Truss",
    url: SITE_URL,
    inLanguage: "en-US",
    publisher: { "@id": ORG_ID },
  };
}

const usd = (cents: number) => (cents / 100).toFixed(2);

/** Truss itself, with its real plans and prices (lib/plans.ts). */
export function softwareSchema() {
  const offer = (name: string, cents: number, description: string, unit = "MON") => ({
    "@type": "Offer",
    name,
    price: usd(cents),
    priceCurrency: "USD",
    description,
    url: `${SITE_URL}/pricing`,
    ...(cents > 0
      ? { priceSpecification: { "@type": "UnitPriceSpecification", price: usd(cents), priceCurrency: "USD", unitCode: unit, referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: unit } } }
      : {}),
  });
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": APP_ID,
    name: "Truss",
    description: SUMMARY,
    applicationCategory: "BusinessApplication",
    operatingSystem: "iOS, Web",
    url: SITE_URL,
    installUrl: APP_URL,
    publisher: { "@id": ORG_ID },
    offers: [
      offer("Free", 0, `1 user, ${PLANS.free.documentsPerMonth} documents a month, unlimited invoices.`),
      offer("Pro", PLANS.pro.baseCents, `Monthly. 1 user included, up to ${PLANS.pro.maxMembers} users; unlimited documents, change orders and a public profile page; ${TRIAL_DAYS}-day free trial.`),
      offer("Pro, yearly", PLANS.pro.baseCentsYearly, `Billed yearly, ${YEARLY_DISCOUNT_PERCENT}% off twelve months.`, "ANN"),
      offer("Business", PLANS.business.baseCents, `Monthly. 1 user included, up to ${PLANS.business.maxMembers} users; everything in Pro; ${TRIAL_DAYS}-day free trial.`),
      offer("Business, yearly", PLANS.business.baseCentsYearly, `Billed yearly, ${YEARLY_DISCOUNT_PERCENT}% off twelve months.`, "ANN"),
    ],
  };
}

export function faqSchema(faq: readonly Faq[], path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path === "/" ? "" : path}#faq`,
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: plainText(item.q),
      acceptedAnswer: { "@type": "Answer", text: plainText(item.a) },
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: step.name,
      item: `${SITE_URL}${step.path === "/" ? "" : step.path}`,
    })),
  };
}

export function articleSchema(page: ContentPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.h1,
    description: page.description,
    dateModified: page.updated,
    inLanguage: "en-US",
    mainEntityOfPage: `${SITE_URL}${page.path}`,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    image: `${SITE_URL}${page.path}/opengraph-image`,
  };
}

/** Title, description, canonical URL, Open Graph and Twitter for a page. Its share image comes from its opengraph-image file. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = path === "/" ? "/" : path;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: "Truss", locale: "en_US" },
    twitter: { card: "summary_large_image", title, description },
  };
}
