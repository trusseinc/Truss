import type { ContentPage } from "./types";

import eSignature from "@/content/features/e-signature";
import invoicing from "@/content/features/invoicing";
import changeOrders from "@/content/features/change-orders";
import payments from "@/content/features/payments";
import estimatesAndContracts from "@/content/features/estimates-and-contracts";
import webApp from "@/content/platforms/web-app";
import iphoneApp from "@/content/platforms/iphone-app";
import aboutTruss from "@/content/company/about-truss";
import compareDocusign from "@/content/compare/docusign";
import docusignAlternative from "@/content/compare/docusign-alternative";

import contractors from "@/content/trades/contractors";
import generalContractors from "@/content/trades/general-contractors";
import remodelers from "@/content/trades/remodelers";
import roofers from "@/content/trades/roofers";
import plumbers from "@/content/trades/plumbers";
import electricians from "@/content/trades/electricians";
import hvac from "@/content/trades/hvac";
import landscapers from "@/content/trades/landscapers";
import painters from "@/content/trades/painters";
import handymen from "@/content/trades/handymen";
import concreteAndPaving from "@/content/trades/concrete-and-paving";
import flooring from "@/content/trades/flooring";
import fencingAndDecks from "@/content/trades/fencing-and-decks";

import changeOrderGuide from "@/content/guides/how-to-write-a-change-order";
import contractOnlineGuide from "@/content/guides/how-to-get-a-contract-signed-online";
import invoiceGuide from "@/content/guides/how-to-invoice-as-a-contractor";
import paymentTermsGuide from "@/content/guides/contractor-payment-terms-explained";
import depositsGuide from "@/content/guides/deposits-and-progress-billing";
import legalGuide from "@/content/guides/is-an-electronic-signature-legally-binding";
import estimateQuoteGuide from "@/content/guides/estimate-vs-quote-vs-contract";
import paidFasterGuide from "@/content/guides/how-to-get-paid-faster-as-a-contractor";

/** Every content page, in the order the footer and llms.txt list them within each kind. */
export const CONTENT_PAGES: readonly ContentPage[] = [
  eSignature,
  invoicing,
  payments,
  changeOrders,
  estimatesAndContracts,
  webApp,
  iphoneApp,
  aboutTruss,
  compareDocusign,
  docusignAlternative,
  contractors,
  generalContractors,
  remodelers,
  roofers,
  plumbers,
  electricians,
  hvac,
  landscapers,
  painters,
  handymen,
  concreteAndPaving,
  flooring,
  fencingAndDecks,
  changeOrderGuide,
  contractOnlineGuide,
  invoiceGuide,
  paymentTermsGuide,
  depositsGuide,
  legalGuide,
  estimateQuoteGuide,
  paidFasterGuide,
];

/** The site's other pages (not from content/), for the sitemap, footer and llms.txt. */
export const STATIC_PAGES = [
  { path: "/", name: "Home", blurb: "What Truss does: e-signatures, invoices, card and bank payments and change orders for contractors.", updated: "2026-12-19" },
  { path: "/pricing", name: "Pricing", blurb: "Free, Pro ($19.99 a month), Business ($49.99 a month) and Enterprise, with what each includes.", updated: "2026-12-19" },
  { path: "/team", name: "Team", blurb: "The founders of Truss: Devan Labbe, CEO, and Shiwaum Khera, CTO.", updated: "2026-12-19" },
  { path: "/guides", name: "Guides", blurb: "Practical guides for contractors on change orders, contracts, invoicing, payment terms and e-signature law.", updated: "2026-12-19" },
] as const;

const byPath = new Map(CONTENT_PAGES.map((page) => [page.path, page]));

export function pageByPath(path: string): ContentPage | undefined {
  return byPath.get(path);
}

export function pagesOfKind(...kinds: ContentPage["kind"][]): ContentPage[] {
  return CONTENT_PAGES.filter((page) => kinds.includes(page.kind));
}

/** Pages served at the top level (/e-signature, /about-truss, /docusign-alternative…). */
export function rootPages(): ContentPage[] {
  return CONTENT_PAGES.filter((page) => /^\/[^/]+$/.test(page.path));
}

/** Pages under a folder: "/for", "/compare" or "/guides". */
export function pagesUnder(folder: string): ContentPage[] {
  return CONTENT_PAGES.filter((page) => page.path.startsWith(`${folder}/`));
}

/** The breadcrumb trail: Home, the section's index when there is one, then the page. */
export function trailFor(page: ContentPage): { name: string; path: string }[] {
  const trail = [{ name: "Home", path: "/" }];
  if (page.kind === "guide") trail.push({ name: "Guides", path: "/guides" });
  trail.push({ name: page.navLabel, path: page.path });
  return trail;
}
