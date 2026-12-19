/**
 * The content model for the site's feature, trade, comparison, guide and company pages. Each page is
 * one file in content/ that exports a `ContentPage`; components/content/ContentPageView.tsx draws it
 * in the site's design, and lib/seo.ts turns it into metadata, JSON-LD, the sitemap and llms.txt.
 *
 * Text fields are plain sentences. Inside `text`, `a`, list items and table cells two marks are
 * allowed: [label](/path) for a link (internal paths must be pages of this site; https:// links open
 * as external) and **bold**. Nothing else is parsed.
 */
import type { ScreenName } from "@/components/Phone";

/** Real screenshots only: the iPhone screens (drawn in a phone) or the web app (in a browser frame). */
export type WebScreen = "web-home" | "web-job" | "web-invoice" | "web-recipients";
export type Screenshot = ScreenName | WebScreen;

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  /** A comparison or reference table: a caption, the header row, and the rows. */
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  /** A short highlighted note (for example "General information, not legal advice"). */
  | { type: "note"; title?: string; text: string }
  /** A second real screenshot inside the article, with a caption under it. */
  | { type: "screenshot"; screen: Screenshot; caption: string };

export interface Section {
  /** An h2. Use the search phrase this section answers, naturally. */
  heading: string;
  blocks: Block[];
}

export interface Faq {
  /** A real question, as people ask it, ending with "?". */
  q: string;
  /** A direct answer first, in one to four sentences. */
  a: string;
}

export type PageKind = "feature" | "platform" | "trade" | "compare" | "guide" | "company";

export interface ContentPage {
  /** The page's address, for example "/e-signature" or "/for/roofers". */
  path: string;
  kind: PageKind;
  /** The <title>, under 60 characters including " | Truss" if used, with the main search phrase. */
  title: string;
  /** The meta description, under 155 characters, with the main search phrase used naturally. */
  description: string;
  /** Short label for breadcrumbs, the footer and related-page cards, for example "Roofers". */
  navLabel: string;
  /** One line under the label on related-page cards and in llms.txt. */
  blurb: string;
  /** A small label over the h1, for example "E-signature" or "For roofers". */
  eyebrow: string;
  /** The page's only <h1>. */
  h1: string;
  /** The hero line under the h1: one or two sentences. */
  intro: string;
  /** Guides only: the short summary box at the top ("In short"), 2-4 sentences. */
  summary?: string;
  /** The hero's real screenshot and what it shows. */
  hero: { screen: Screenshot; caption: string };
  /** "How it works": three or four short steps. Guides may leave this out. */
  steps?: { title: string; text: string }[];
  sections: Section[];
  faq: Faq[];
  /** Paths of related pages on this site (3-6), shown as cards and linked. */
  related: string[];
  /** When the content was last changed, YYYY-MM-DD (the sitemap's lastmod). */
  updated: string;
  /** The line on the page's share image. Defaults to the h1. */
  ogLine?: string;
}
