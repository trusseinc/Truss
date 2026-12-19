import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Split } from "@/components/Split";
import { pagesOfKind } from "@/lib/content/registry";
import { SITE_URL } from "@/lib/links";
import { SUMMARY, breadcrumbSchema, pageMetadata } from "@/lib/seo";

const TITLE = "Guides for Contractors: Contracts, Invoices | Truss";
const DESCRIPTION =
  "Practical guides for contractors: writing change orders, getting contracts signed online, invoicing, payment terms, deposits and e-signature law.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/guides" });

export default function GuidesIndex() {
  const guides = pagesOfKind("guide");
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Guides for contractors",
            url: `${SITE_URL}/guides`,
            hasPart: guides.map((guide) => ({ "@type": "Article", headline: guide.h1, url: `${SITE_URL}${guide.path}` })),
          },
        ]}
      />
      <section aria-labelledby="guides-title" className="mx-auto max-w-page px-5 pb-28 pt-16 sm:px-8 sm:pt-24">
        <div className="mx-auto max-w-[820px] text-center">
          <Split as="h1" id="guides-title" onLoad text="Guides for contractors" className="display text-[52px] sm:text-[76px]" />
          <p data-rise="" className="mt-6 text-[19px] leading-relaxed text-text-muted sm:text-[21px]">
            Plain answers to the paperwork questions that come up on every job: change orders, contracts, invoices, deposits,
            payment terms and whether an e-signature holds up.
          </p>
          <p data-rise="" className="mx-auto mt-8 max-w-[620px] border-l-2 border-accent pl-4 text-left text-[15px] leading-relaxed text-text-muted">
            {SUMMARY}
          </p>
        </div>
        <ul data-stagger="" className="mt-16 grid gap-5 md:grid-cols-2">
          {guides.map((guide) => (
            <li key={guide.path} data-rise="">
              <Link href={guide.path} className="lift group flex h-full flex-col rounded-card border border-border bg-white p-8">
                <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-text-primary">{guide.h1}</h2>
                <p className="mt-3 flex-1 text-[16px] leading-relaxed text-text-muted">{guide.blurb}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-text-primary">
                  Read the guide <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
