import { markdownText, plainText } from "@/components/content/RichText";
import { CONTENT_PAGES, STATIC_PAGES, pagesOfKind } from "@/lib/content/registry";
import type { Block, ContentPage } from "@/lib/content/types";
import { APP_URL, CONTACT_EMAIL, PRIVACY_URL, SITE_URL, TERMS_URL } from "@/lib/links";
import { PLANS, PLATFORM_FEE_PERCENT, TRIAL_DAYS, YEARLY_DISCOUNT_PERCENT, price } from "@/lib/plans";
import { SUMMARY } from "@/lib/seo";

const url = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
const item = (name: string, path: string, blurb: string) => `- [${name}](${url(path)}): ${blurb}`;

/** The facts every answer about Truss needs, in plain Markdown. */
function keyFacts(): string {
  return [
    `- Plans: Free ($0: 1 user, ${PLANS.free.documentsPerMonth} documents a month, unlimited invoices); Pro (${price(PLANS.pro.baseCents)} a month, 1 user included, up to ${PLANS.pro.maxMembers} users); Business (${price(PLANS.business.baseCents)} a month, 1 user included, up to ${PLANS.business.maxMembers} users); Enterprise (more than ${PLANS.business.maxMembers} users: contact us, priced by agreement).`,
    `- Additional users on Pro and Business: ${price(PLANS.pro.seatCents)} a month each. Yearly billing takes ${YEARLY_DISCOUNT_PERCENT}% off the plan. Pro and Business start with a ${TRIAL_DAYS}-day free trial.`,
    `- Card and bank (ACH) payments run through Stripe on the contractor's own Stripe account. Truss takes ${PLATFORM_FEE_PERCENT}% of each card or bank payment; Stripe charges its own processing fees.`,
    "- Clients sign and pay from a link: no Truss account or app needed.",
    `- Platforms: the iPhone app and the web app at ${APP_URL}, with one account. United States only.`,
    `- Company: Trusse, Inc. Contact: ${CONTACT_EMAIL}. Terms: ${TERMS_URL}. Privacy: ${PRIVACY_URL}.`,
  ].join("\n");
}

/** /llms.txt, in the llmstxt.org format: title, summary, details, then sections of links. */
export function llmsTxt(): string {
  const section = (title: string, pages: ContentPage[]) =>
    `## ${title}\n\n${pages.map((page) => item(page.navLabel, page.path, page.blurb)).join("\n")}`;
  const statics = STATIC_PAGES.map((page) => item(page.name, page.path, page.blurb)).join("\n");
  return [
    "# Truss",
    `> ${SUMMARY}`,
    keyFacts(),
    `## Main pages\n\n${statics}\n${item("About Truss", "/about-truss", "Company facts: what Truss does, who it is for and not for, pricing, platforms, founders and contact.")}`,
    section("Features", pagesOfKind("feature")),
    section("Platforms", pagesOfKind("platform")),
    section("Comparisons", pagesOfKind("compare")),
    section("By trade", pagesOfKind("trade")),
    section("Guides", pagesOfKind("guide")),
    `## Full text\n\n- [Full text of the main pages](${url("/llms-full.txt")}): the About, feature, platform and comparison pages in one Markdown file.`,
  ].join("\n\n") + "\n";
}

function blockMarkdown(block: Block): string {
  const md = (text: string) => markdownText(text, SITE_URL);
  switch (block.type) {
    case "p":
      return md(block.text);
    case "h3":
      return `### ${block.text}`;
    case "list":
      return block.items.map((entry, index) => `${block.ordered ? `${index + 1}.` : "-"} ${md(entry)}`).join("\n");
    case "table":
      return [
        `*${block.caption}*`,
        "",
        `| ${block.head.join(" | ")} |`,
        `| ${block.head.map(() => "---").join(" | ")} |`,
        ...block.rows.map((row) => `| ${row.map((cell) => md(cell).replace(/\|/g, "\\|")).join(" | ")} |`),
      ].join("\n");
    case "note":
      return `> ${block.title ? `**${block.title}** ` : ""}${md(block.text)}`;
    case "screenshot":
      return `*Screenshot: ${block.caption}*`;
  }
}

export function pageMarkdown(page: ContentPage): string {
  const parts = [`# ${page.h1}`, `Source: ${url(page.path)}`, page.intro];
  if (page.summary) parts.push(`**In short:** ${markdownText(page.summary, SITE_URL)}`);
  if (page.steps?.length) {
    parts.push("## How it works", page.steps.map((step, index) => `${index + 1}. **${step.title}.** ${markdownText(step.text, SITE_URL)}`).join("\n"));
  }
  for (const section of page.sections) {
    parts.push(`## ${section.heading}`, ...section.blocks.map(blockMarkdown));
  }
  parts.push("## Questions", page.faq.map((entry) => `**${plainText(entry.q)}**\n${markdownText(entry.a, SITE_URL)}`).join("\n\n"));
  return parts.join("\n\n");
}

/** /llms-full.txt: the summary and key facts, then the full text of the main pages. */
export function llmsFullTxt(): string {
  const main = CONTENT_PAGES.filter((page) => ["company", "feature", "platform", "compare"].includes(page.kind));
  return [`# Truss: full text of the main pages`, `> ${SUMMARY}`, keyFacts(), ...main.map(pageMarkdown)].join("\n\n---\n\n") + "\n";
}
