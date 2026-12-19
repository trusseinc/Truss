import Link from "next/link";
import { BrowserFrame } from "@/components/BrowserFrame";
import { ButtonLink } from "@/components/Buttons";
import { ArrowRightIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Phone } from "@/components/Phone";
import { Split } from "@/components/Split";
import { RichText } from "@/components/content/RichText";
import { pageByPath, trailFor } from "@/lib/content/registry";
import { WEB_SCREENS, isWebScreen } from "@/lib/content/screens";
import type { Block, ContentPage, Screenshot } from "@/lib/content/types";
import { APP_URL } from "@/lib/links";
import { PLANS } from "@/lib/plans";
import { SUMMARY, articleSchema, breadcrumbSchema, faqSchema, softwareSchema } from "@/lib/seo";

const prose = "text-[17px] leading-[1.75] text-text-primary sm:text-[18px]";

function Shot({ screen, priority, tilt = 0 }: { screen: Screenshot; priority?: boolean; tilt?: number }) {
  if (isWebScreen(screen)) {
    const web = WEB_SCREENS[screen];
    return (
      <BrowserFrame
        src={web.src}
        alt={web.alt}
        width={web.width}
        height={web.height}
        priority={priority}
        sizes="(min-width: 1200px) 1000px, (min-width: 768px) 86vw, 100vw"
      />
    );
  }
  return (
    <div className="mx-auto w-[min(300px,72vw)]" style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}>
      <Phone screen={screen} priority={priority} sizes="(min-width: 768px) 300px, 72vw" />
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className={prose}>
          <RichText text={block.text} />
        </p>
      );
    case "h3":
      return <h3 className="pt-4 text-[21px] font-semibold tracking-[-0.01em] text-text-primary sm:text-[22px]">{block.text}</h3>;
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag className={`flex flex-col gap-2.5 ${prose}`}>
          {block.items.map((item, index) => (
            <li key={item} className="flex gap-3">
              {block.ordered ? (
                <span aria-hidden="true" className="w-6 shrink-0 font-medium tabular-nums text-accent-text">{index + 1}.</span>
              ) : (
                <span aria-hidden="true" className="mt-[12px] size-1.5 shrink-0 rounded-full bg-accent" />
              )}
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </Tag>
      );
    }
    case "table":
      return (
        <div className="relative -mx-1 overflow-x-auto rounded-card border border-border bg-white">
          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
            <caption className="px-6 pt-5 text-left text-[14px] text-text-muted">{block.caption}</caption>
            <thead>
              <tr className="border-b border-border">
                {block.head.map((cell, index) => (
                  <th key={`${cell}-${index}`} scope="col" className="px-6 py-4 font-semibold text-text-primary">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-border last:border-0">
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th key={cellIndex} scope="row" className="px-6 py-4 align-top font-medium text-text-primary">
                        <RichText text={cell} />
                      </th>
                    ) : (
                      <td key={cellIndex} className="px-6 py-4 align-top leading-relaxed text-text-primary">
                        <RichText text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "note":
      return (
        <aside className="rounded-card border border-border bg-sidebar px-6 py-5">
          {block.title && <p className="text-[15px] font-semibold text-text-primary">{block.title}</p>}
          <p className="mt-1 text-[16px] leading-relaxed text-text-primary">
            <RichText text={block.text} />
          </p>
        </aside>
      );
    case "screenshot":
      return (
        <figure className="py-4">
          <Shot screen={block.screen} />
          <figcaption className="mt-5 text-center text-[14px] text-text-muted">{block.caption}</figcaption>
        </figure>
      );
  }
}

/** A feature, trade, comparison, guide or company page (lib/content/types.ts), in the site's design. */
export function ContentPageView({ page }: { page: ContentPage }) {
  const trail = trailFor(page);
  const related = page.related.map((path) => pageByPath(path)).filter((p): p is ContentPage => Boolean(p));
  const web = isWebScreen(page.hero.screen);
  const schemas: object[] = [breadcrumbSchema(trail), faqSchema(page.faq, page.path)];
  if (page.kind === "guide") schemas.push(articleSchema(page));
  if (page.kind === "platform" || page.kind === "company") schemas.push(softwareSchema());

  return (
    <>
      <JsonLd data={schemas} />

      {/* Hero */}
      <section aria-labelledby="page-title" className="relative overflow-x-clip">
        <div className="mx-auto max-w-page px-5 pt-8 sm:px-8 sm:pt-12">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[14px] text-text-muted">
              {trail.map((step, index) => (
                <li key={step.path} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {index < trail.length - 1 ? (
                    <Link href={step.path} className="link-slide hover:text-text-primary">
                      {step.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-text-primary">
                      {step.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* The hero comes in with CSS alone, so it paints before the motion script loads. */}
          <div className={`mt-10 grid items-center gap-14 pb-16 sm:mt-14 md:pb-24 ${web ? "" : "lg:grid-cols-[1.15fr_0.85fr]"}`}>
            <div className={web ? "mx-auto max-w-[880px] text-center" : ""}>
              <p className="rise-in inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-[14px] font-medium text-text-primary shadow-card">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {page.eyebrow}
              </p>
              <Split as="h1" id="page-title" onLoad text={page.h1} className="display mt-6 text-[46px] sm:text-[64px] lg:text-[76px]" />
              <p className="rise-in mt-6 text-[19px] leading-relaxed text-text-muted [--delay:120ms] sm:text-[21px]">
                {page.intro}
              </p>
              <div className={`rise-in mt-8 flex flex-wrap items-center gap-4 [--delay:200ms] ${web ? "justify-center" : ""}`}>
                <ButtonLink href={APP_URL} size="lg">
                  Get started free
                </ButtonLink>
                <Link href="/pricing" className="link-slide inline-flex items-center gap-2 text-[16px] font-medium text-text-primary">
                  See pricing <ArrowRightIcon className="size-4" />
                </Link>
              </div>
              {/* The plain-language summary every page carries, near the top. */}
              <p className={`rise-in mt-8 max-w-[620px] border-l-2 [--delay:280ms] border-accent pl-4 text-[15px] leading-relaxed text-text-muted ${web ? "mx-auto text-left" : ""}`}>
                {SUMMARY}
              </p>
            </div>
            <figure className={`rise-in [--delay:240ms] ${web ? "mx-auto w-full max-w-[1000px]" : ""}`}>
              <Shot screen={page.hero.screen} priority tilt={web ? 0 : 3} />
              <figcaption className="mt-6 text-center text-[14px] text-text-muted">{page.hero.caption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Guides: the short answer first. */}
      {page.summary && (
        <section aria-label="In short" className="mx-auto max-w-[800px] px-5 pb-16 sm:px-8">
          <div data-rise="" className="rounded-card border border-border bg-white px-7 py-6 shadow-card">
            <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-accent-text">In short</p>
            <p className="mt-2 text-[18px] leading-relaxed text-text-primary">
              <RichText text={page.summary} />
            </p>
          </div>
        </section>
      )}

      {/* How it works */}
      {page.steps && page.steps.length > 0 && (
        <section aria-labelledby="how-title" className="bg-sidebar py-20 md:py-28">
          <div className="mx-auto max-w-page px-5 sm:px-8">
            <Split id="how-title" text="How it works" className="display text-center text-[40px] sm:text-[56px]" />
            <ol data-stagger="" className={`mt-12 grid gap-5 ${page.steps.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
              {page.steps.map((step, index) => (
                <li key={step.title} data-rise="" className="lift rounded-card border border-border bg-white p-7">
                  <span className="font-serif text-[34px] leading-none text-accent-text">{index + 1}</span>
                  <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.01em]">{step.title}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-text-muted">
                    <RichText text={step.text} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* The article */}
      <div className="mx-auto max-w-[760px] px-5 py-20 sm:px-8 md:py-28">
        {page.sections.map((section, index) => (
          <section key={section.heading} aria-labelledby={`s-${index}`} className="mt-16 first:mt-0">
            <Split id={`s-${index}`} text={section.heading} className="display text-[34px] sm:text-[44px]" />
            <div className="mt-6 flex flex-col gap-6">
              {section.blocks.map((block, blockIndex) => (
                <div key={blockIndex} data-rise="">
                  <BlockView block={block} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="mx-auto max-w-[860px] px-5 pb-24 sm:px-8 md:pb-28">
        <Split id="faq-title" text="Questions" className="display text-center text-[40px] sm:text-[56px]" />
        <div data-stagger="" className="mt-10 border-t border-border">
          {page.faq.map((item) => (
            <details key={item.q} data-rise="" className="border-b border-border">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-[18px] font-medium sm:text-[20px]">
                <h3 className="text-[inherit] font-[inherit]">{item.q}</h3>
                <span aria-hidden="true" className="faq-plus relative size-4 shrink-0">
                  <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-ink" />
                  <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-ink" />
                </span>
              </summary>
              <p className="pb-7 pr-10 text-[17px] leading-relaxed text-text-muted">
                <RichText text={item.a} />
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Related pages */}
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-sidebar py-20 md:py-24">
          <div className="mx-auto max-w-page px-5 sm:px-8">
            <Split id="related-title" text="Related" className="display text-[36px] sm:text-[48px]" />
            <ul data-stagger="" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.path} data-rise="">
                  <Link href={item.path} className="lift group flex h-full flex-col rounded-card border border-border bg-white p-7">
                    <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-muted">{kindLabel(item)}</span>
                    <span className="mt-3 text-[20px] font-semibold tracking-[-0.01em] text-text-primary">{item.navLabel}</span>
                    <span className="mt-2 flex-1 text-[15px] leading-relaxed text-text-muted">{item.blurb}</span>
                    <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-medium text-text-primary">
                      Read more <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Call to action */}
      <section aria-labelledby="cta-title" className="px-5 py-24 text-center sm:px-8 md:py-32">
        <Split as="h2" id="cta-title" text="Start free. Upgrade when you need more." className="display mx-auto max-w-[900px] text-[44px] sm:text-[64px]" />
        <p data-rise="" className="mx-auto mt-5 max-w-[560px] text-[18px] text-text-muted">
          The Free plan includes {PLANS.free.documentsPerMonth} documents a month and unlimited invoices, on the iPhone and the web.
        </p>
        <div data-rise="" className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <ButtonLink href={APP_URL} size="lg">
            Get started free
          </ButtonLink>
          <ButtonLink href="/pricing" kind="secondary" size="lg">
            See pricing
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

function kindLabel(page: ContentPage): string {
  return { feature: "Feature", platform: "Platform", trade: "Trade", compare: "Comparison", guide: "Guide", company: "Company" }[page.kind];
}

