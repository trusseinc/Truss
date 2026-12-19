import type { Metadata } from "next";
import Link from "next/link";
import { AppStoreBadge } from "@/components/AppStoreBadge";
import { BrowserFrame } from "@/components/BrowserFrame";
import { ButtonLink } from "@/components/Buttons";
import { HeroCloud } from "@/components/HeroCloud";
import { Phone } from "@/components/Phone";
import { JsonLd } from "@/components/JsonLd";
import { SUMMARY, faqSchema, pageMetadata, softwareSchema } from "@/lib/seo";
import { ArrowRightIcon, CardIcon, ChangeOrderIcon, LaptopIcon, PhoneIcon, SignatureIcon } from "@/components/Icons";
import { APP_URL } from "@/lib/links";
import { PLANS, PLATFORM_FEE_PERCENT, TRIAL_DAYS, price } from "@/lib/plans";

const DESCRIPTION =
  "Send estimates, contracts and change orders for e-signature, invoice clients and get paid by card or bank. The contractor app for iPhone and the web.";

export const metadata: Metadata = pageMetadata({ title: "Truss: E-Signature, Invoicing and Payments for Contractors", description: DESCRIPTION, path: "/" });

// Every claim below is something the iPhone app and the web app do today (checked in their code):
// signing from a link with signers in order and a sealed PDF with its certificate; Stripe card and
// bank payments on the contractor's own Stripe account, and payments recorded by hand; uploaded PDFs
// with signature, initials, date, name, text and checkbox fields; change orders that move the job
// total once signed (Pro and Business); the same account on the iPhone and the web.

const FEATURES = [
  { icon: SignatureIcon, title: "Sign anywhere", body: "Clients sign from a link on any phone or computer, no account needed." },
  { icon: CardIcon, title: "Get paid by card or bank", body: "Invoices are paid through Stripe, or record cash, check, Zelle or Venmo." },
  { icon: ChangeOrderIcon, title: "Change orders in seconds", body: "Describe the change and the price, send it, and the job total follows." },
] as const;

const CARDS = [
  { title: "Simple", body: `Pricing starts free. Pro is ${price(PLANS.pro.baseCents)} a month when you need more.` },
  { title: "Fast", body: "Send a document for signature in seconds, from the job site or the office." },
  { title: "Everywhere", body: "The iPhone app and the web app share one account, with the same jobs and documents." },
] as const;

const PANELS = [
  {
    eyebrow: "Jobs",
    title: "Every job, estimate to invoice, in one place.",
    body: "The estimate, contract, change orders and invoices for a job sit together, with what has been billed, what has been paid and what is left to bill.",
    screen: "job",
    tilt: -6,
    more: "#faq-pay",
    moreLabel: "Learn more about payments",
  },
  {
    eyebrow: "Signatures",
    title: "Add a signature. Send it in seconds.",
    body: "Upload a PDF, place signature, initials, date, name, text and checkbox fields for each signer, and send it. When everyone has signed, a sealed PDF with a certificate of completion is ready.",
    screen: "addFields",
    tilt: 6,
    more: "#faq-pdf",
    moreLabel: "Learn more about signing your own PDFs",
  },
  {
    eyebrow: "Change orders",
    title: "Change order? Send it. Get it signed.",
    body: "Describe what changes and the price. Your client signs from a link, and once it is signed the job total updates.",
    screen: "changeOrder",
    tilt: -6,
    more: "#faq-change-orders",
    moreLabel: "Learn more about change orders",
  },
] as const;

const STEPS = [
  { title: "Create your account", body: "Sign up free on the web, then add your company's name and logo." },
  { title: "Add a client and a job", body: "The estimate, contract, change orders and invoices all live on the job." },
  { title: "Send it and get paid", body: "Your client signs from a link. Connect Stripe, and they pay invoices by card or bank." },
] as const;

// Answers from the apps' code and the Terms (pay.trusspayroll.com/terms) only.
const FAQ = [
  {
    id: "faq-account",
    q: "Do my clients need a Truss account?",
    a: "No. Clients open the document from a link, confirm a one-time code sent to their email address, and sign. Invoices are paid from a link too.",
  },
  {
    id: "faq-pay",
    q: "How do my clients pay?",
    a: `By card or bank through Stripe, on your own Stripe account; the money goes to your Stripe balance, less the ${PLATFORM_FEE_PERCENT}% Truss fee and Stripe's fees. If a client pays by cash, check, Zelle or Venmo, record the payment and the job stays up to date.`,
  },
  {
    id: "faq-pdf",
    q: "Can I send my own PDF?",
    a: "Yes. Upload a PDF, place signature, initials, date, name, text and checkbox fields for each signer, and send it. Signers sign in the order you set.",
  },
  {
    id: "faq-change-orders",
    q: "How do change orders work?",
    a: "Create a change order on a job with what changes and the price. Your client signs it from a link, and once it is signed the job total updates. Change orders come with Pro and Business.",
  },
  {
    id: "faq-signed",
    q: "What happens when everyone has signed?",
    a: "Truss seals the PDF and adds a certificate of completion with each signer's consent, verification and signing time. Every signer gets the signed copy by email.",
  },
  {
    id: "faq-free",
    q: "Is there a free plan?",
    a: `Yes. Free includes 1 user, ${PLANS.free.documentsPerMonth} documents a month and unlimited invoices. Pro and Business start with a ${TRIAL_DAYS}-day free trial.`,
  },
] as const;

const sectionTitle = "display text-center text-[30px] sm:text-[38px] lg:text-[44px]";

export default function HomePage() {
  return (
    <>
      <JsonLd data={[softwareSchema(), faqSchema(FAQ, "/")]} />
      {/* 2. Hero */}
      {/* The hero is exactly the screen under the sticky nav (from 640 px): the text, then both phones,
          sized by globals.css (.hero-stage / .hero-phone) to the room the text leaves. */}
      <section data-hero="" aria-labelledby="hero-title" className="relative flex flex-col overflow-x-clip sm:h-[calc(100svh-72px)] sm:min-h-[560px]">
        <div className="mx-auto max-w-page px-5 pt-6 text-center sm:px-8 sm:pt-8">
          <h1 id="hero-title" className="display mx-auto max-w-[980px] text-[40px] sm:text-[52px] lg:text-[64px]">
            <span className="block">Sign. Get paid.</span>
            <span className="block">Keep the job moving.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[700px] text-[17px] leading-relaxed text-text-muted sm:text-[20px]">{DESCRIPTION}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href={APP_URL} size="lg">
              Get started
            </ButtonLink>
            <AppStoreBadge height={52} />
          </div>
        </div>

        <div className="hero-stage relative mx-auto mt-6 w-full max-w-[1100px] px-5 sm:flex-1">
          <HeroCloud className="absolute -bottom-[6%] -left-[30%] -right-[30%] top-[-12%] sm:-left-[8%] sm:-right-[8%]" />
          <div className="relative flex items-start justify-center">
            <div data-hero-drift="left" data-speed="0.7" className="hero-phone relative z-10">
              <div data-hero-phone="" data-tilt="-8" style={{ transform: "rotate(-8deg)" }}>
                <Phone screen="home" priority sizes="(min-width: 640px) 300px, 190px" />
              </div>
            </div>
            <div data-hero-drift="right" data-speed="1.2" className="hero-phone hero-phone-second relative -ml-[clamp(24px,4vw,56px)]">
              <div data-hero-phone="" data-tilt="6" style={{ transform: "rotate(6deg)" }}>
                <Phone screen="job" priority sizes="(min-width: 640px) 300px, 190px" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three small features, after the plain-language summary every page carries. */}
      <section aria-label="What Truss does" className="mx-auto max-w-page px-5 py-16 sm:px-8 md:py-20">
        <p className="mx-auto mb-14 max-w-[760px] text-center text-[19px] leading-relaxed text-text-primary sm:text-[21px]">
          {SUMMARY}
        </p>
        <ul className="grid gap-12 border-t border-border pt-14 sm:grid-cols-3 sm:gap-10">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="text-center sm:text-left">
              <span className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-white text-text-primary">
                <feature.icon className="size-5" strokeWidth={1.5} />
              </span>
              <h2 className="display mt-5 text-[22px]">{feature.title}</h2>
              <p className="mx-auto mt-2 max-w-[320px] text-[16px] leading-relaxed text-text-muted sm:mx-0">{feature.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Simple, Fast, Everywhere */}
      <section aria-labelledby="cards-title" className="mx-auto max-w-page px-5 pb-24 sm:px-8 md:pb-32">
        <h2 id="cards-title" className={sectionTitle}>Built for contractors.</h2>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {CARDS.map((card, index) => (
            <li key={card.title} className="lift rounded-card border border-border bg-white p-8 sm:p-10">
              <span aria-hidden="true" className="block text-[14px] font-medium text-text-muted">
                0{index + 1}
              </span>
              <h3 className="display mt-10 text-[32px]">{card.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-text-muted">{card.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. One app for the whole job */}
      <section aria-labelledby="one-app-title" className="bg-sidebar py-24 md:py-32">
        <div className="mx-auto max-w-page px-5 sm:px-8">
          <h2 id="one-app-title" className={sectionTitle}>One app for the whole job.</h2>
          <div className="mt-16 flex flex-col gap-6 md:mt-20 md:gap-8">
            {PANELS.map((panel, index) => {
              const phoneFirst = index % 2 === 1;
              return (
                <article
                  key={panel.title}
                  aria-labelledby={`panel-${index}`}
                  className="grid items-center gap-12 overflow-hidden rounded-[32px] bg-bg px-6 py-12 sm:px-12 md:grid-cols-2 md:gap-6 md:py-16 lg:px-16"
                >
                  <div className={phoneFirst ? "md:order-2" : ""}>
                    <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-muted">{panel.eyebrow}</p>
                    <h3 id={`panel-${index}`} className="display mt-4 max-w-[460px] text-[28px] sm:text-[34px]">{panel.title}</h3>
                    <p className="mt-5 max-w-[440px] text-[17px] leading-relaxed text-text-muted">
                      {panel.body}
                    </p>
                    <a href={panel.more} aria-label={panel.moreLabel} className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-text-primary">
                      <span className="link-slide">Learn more</span>
                      <ArrowRightIcon className="size-4" />
                    </a>
                  </div>
                  <div className={`flex justify-center ${phoneFirst ? "md:order-1" : ""}`}>
                    <div className="w-[clamp(200px,24vw,290px)]">
                      <Phone screen={panel.screen} sizes="(min-width: 1200px) 290px, (min-width: 768px) 24vw, 200px" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Phone and computer */}
      <section aria-labelledby="devices-title" className="mx-auto max-w-page px-5 py-24 sm:px-8 md:py-32">
        <h2 id="devices-title" className={`${sectionTitle} mx-auto max-w-[900px]`}>Works on your phone.<br />Works on your computer.</h2>
        <div className="mt-16 grid items-end gap-16 md:mt-20 md:grid-cols-[minmax(0,4fr)_minmax(0,9fr)] md:gap-12">
          <div>
            <div className="mx-auto w-[clamp(200px,22vw,270px)]">
              <Phone screen="home" sizes="(min-width: 1200px) 270px, (min-width: 768px) 22vw, 200px" />
            </div>
            <DevicePoints
              icon={PhoneIcon}
              title="iPhone"
              points={["Create jobs, send documents and request payments from the job site.", "Sign with your saved signature in one tap."]}
            />
          </div>
          <div>
            <BrowserFrame
              src="/screens/home.png"
              width={2560}
              height={1600}
              sizes="(min-width: 1200px) 800px, (min-width: 768px) 66vw, 100vw"
              alt="The Truss web app's Home screen: the company's earnings, what is outstanding and overdue, documents waiting for signature, and recent activity, with jobs and clients in the sidebar."
            />
            <DevicePoints
              icon={LaptopIcon}
              title="Web"
              points={["The same account, jobs and documents at app.trusspayroll.com.", "Place signature fields on your own PDFs with a mouse."]}
            />
          </div>
        </div>
      </section>

      {/* 7. Get set up */}
      <section aria-labelledby="setup-title" className="bg-sidebar py-24 md:py-32">
        <div className="mx-auto grid max-w-page items-center gap-16 px-5 sm:px-8 md:grid-cols-2">
          <div>
            <h2 id="setup-title" className="display text-[30px] sm:text-[38px] lg:text-[44px]">Get set up in 5 minutes.</h2>
            <ol className="relative mt-12 flex flex-col gap-10">
              <span aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 w-px bg-accent" />
              {STEPS.map((step, index) => (
                <li key={step.title} className="relative flex gap-6">
                  <span
                    aria-hidden="true"
                    className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-control-border bg-sidebar text-[17px] font-semibold text-text-primary"
                  >
                    {index + 1}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="text-[19px] font-medium">
                      <span className="sr-only">Step {index + 1}: </span>
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-[420px] text-[16px] leading-relaxed text-text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex justify-center">
            <div className="w-[clamp(200px,24vw,290px)]">
              <Phone screen="addFields" sizes="(min-width: 1200px) 290px, (min-width: 768px) 24vw, 200px" />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Pricing teaser */}
      <section aria-labelledby="price-title" className="mx-auto max-w-page px-5 py-24 sm:px-8 md:py-32">
        <div
          className="flex flex-col items-start justify-between gap-10 rounded-[32px] border border-border bg-white p-8 sm:p-12 md:flex-row md:items-end lg:p-16"
        >
          <div>
            <h2 id="price-title" className="display text-[30px] sm:text-[38px] lg:text-[44px]">Start free.</h2>
            <p className="mt-4 text-[18px] text-text-muted">
              Pro from <span className="font-medium text-text-primary">{price(PLANS.pro.baseCents)}/mo</span>, with a {TRIAL_DAYS}-day free trial.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <ButtonLink href={APP_URL} size="lg">
              Get started
            </ButtonLink>
            <Link href="/pricing" className="inline-flex items-center gap-2 text-[16px] font-medium text-text-primary">
              <span className="link-slide">See pricing</span>
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section aria-labelledby="faq-title" className="mx-auto max-w-[860px] px-5 pb-24 sm:px-8 md:pb-32">
        <h2 id="faq-title" className={sectionTitle}>Questions</h2>
        <div className="mt-12 border-t border-border">
          {FAQ.map((item) => (
            <details key={item.id} id={item.id} className="border-b border-border">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-[18px] font-medium sm:text-[20px]">
                {item.q}
                <span aria-hidden="true" className="faq-plus relative size-4 shrink-0">
                  <span className="absolute left-0 top-[7.5px] h-px w-4 bg-text-primary" />
                  <span className="absolute left-0 top-[7.5px] h-px w-4 rotate-90 bg-text-primary" />
                </span>
              </summary>
              <p className="max-w-[680px] pb-7 text-[16px] leading-relaxed text-text-muted sm:text-[17px]">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 10. Closing */}
      <section aria-labelledby="closing-title" className="border-t border-border">
        <div className="mx-auto max-w-page px-5 py-28 text-center sm:px-8 md:py-40">
          <h2 id="closing-title" className="display mx-auto max-w-[900px] text-[30px] sm:text-[38px] lg:text-[44px]">Ready when your<br />next job is.</h2>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={APP_URL} size="lg">
              Get started
            </ButtonLink>
            <AppStoreBadge height={52} />
          </div>
        </div>
      </section>
    </>
  );
}

function DevicePoints({ icon: Icon, title, points }: { icon: typeof PhoneIcon; title: string; points: readonly string[] }) {
  return (
    <div className="mt-10">
      <h3 className="flex items-center gap-2 text-[15px] font-medium">
        <Icon className="size-[18px]" strokeWidth={1.5} />
        {title}
      </h3>
      <ul className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
        {points.map((point) => (
          <li key={point} className="text-[16px] leading-relaxed text-text-muted">
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}
