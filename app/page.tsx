import type { Metadata } from "next";
import { AppStoreBadge } from "@/components/AppStoreBadge";
import { BrowserFrame } from "@/components/BrowserFrame";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/Buttons";
import { CallToAction } from "@/components/CallToAction";
import { Parallax } from "@/components/Parallax";
import { Reveal } from "@/components/Reveal";
import { BriefcaseIcon, CardIcon, SignatureIcon } from "@/components/Icons";
import { APP_URL } from "@/lib/links";

const DESCRIPTION =
  "Truss is built for contractors: send estimates, contracts and change orders for e-signature, then invoice and collect by card or bank, from your phone or your computer.";

export const metadata: Metadata = {
  title: { absolute: "Truss - Sign and get paid" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: "Truss - Sign and get paid", description: DESCRIPTION, url: "/" },
};

// Every claim below is something the iPhone app and the web app do today (checked in their code):
// the job page (estimate, contract, change orders, invoices; the job total moves with signed change
// orders), the signing link with signers in order and the sealed PDF with its certificate, Stripe card
// and bank payments, and payments recorded by hand (cash, check, Zelle, Venmo and others).
const FEATURES = [
  {
    title: "Every job in one place",
    body: "The estimate, contract, change orders and invoices for a job sit together. The job total starts from the estimate and stays up to date as change orders are signed.",
    image: { src: "/screens/job.png", width: 2360, height: 1480 },
    alt: "A job in Truss: the job total of $48,500, what has been billed and paid, and the job's estimate, contract and invoices.",
    icon: BriefcaseIcon,
    tile: "bg-tag-blue-fill text-tag-blue-text",
  },
  {
    title: "Signed in minutes",
    body: "Clients sign from a link on any phone or computer, and Truss tracks the signing order. When everyone has signed, a sealed PDF with a certificate of completion is ready.",
    image: { src: "/screens/recipients.png", width: 2200, height: 1180 },
    alt: "A contract's recipients in Truss: the client, first in the signing order, marked Needs to sign, with options to copy the signing link or text it.",
    icon: SignatureIcon,
    tile: "bg-tag-green-fill text-tag-green-text",
  },
  {
    title: "Get paid faster",
    body: "Send invoices your clients can pay by card or bank through Stripe. Paid in cash, check, Zelle or Venmo instead? Record it, and the job stays up to date.",
    image: { src: "/screens/invoice.png", width: 2360, height: 1345 },
    alt: "An invoice in Truss: $5,000 due, marked Overdue, with its total and a Mark as paid button.",
    icon: CardIcon,
    tile: "bg-tag-orange-fill text-tag-orange-text",
  },
] as const;

const STEPS = [
  {
    icon: BriefcaseIcon,
    title: "Create a job",
    body: "Add the client and the job. The estimate, contract, change orders and invoices all live on it.",
  },
  {
    icon: SignatureIcon,
    title: "Send for signature",
    body: "Send the estimate, contract or change order. Your client signs from a link, and you see who has signed.",
  },
  {
    icon: CardIcon,
    title: "Get paid",
    body: "Send an invoice your client pays by card or bank, or record a cash, check, Zelle or Venmo payment.",
  },
] as const;

/** The hero's entrance order: 0 headline, 1 subline, 2 buttons, 3 screenshot (80 ms apart). */
const step = (n: number) => ({ "--step": n }) as CSSProperties;

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-page px-5 pb-16 pt-14 sm:px-8 sm:pt-20 md:pb-24">
        <div className="mx-auto max-w-[760px] text-center">
          <h1 className="hero-in text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[52px] md:text-[60px]" style={step(0)}>
            Sign contracts and get <span className="text-accent-text">paid</span>, all in one place.
          </h1>
          <p className="hero-in mx-auto mt-5 max-w-[640px] text-[17px] leading-relaxed text-text-muted sm:text-[19px]" style={step(1)}>
            Truss is built for contractors: send estimates, contracts and change orders for e-signature, then invoice and
            collect by card or bank, from your phone or your computer.
          </p>
          <div className="hero-in mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row" style={step(2)}>
            <ButtonLink href={APP_URL} size="lg">
              Get started free
            </ButtonLink>
            <AppStoreBadge height={48} />
          </div>
        </div>
        <div className="hero-in-scale mx-auto mt-12 max-w-[1080px] sm:mt-16" style={step(3)}>
          <BrowserFrame
            src="/screens/home.png"
            width={2560}
            height={1600}
            priority
            sizes="(min-width: 1160px) 1080px, 100vw"
            alt="The Truss web app's Home screen: the company's earnings, what is outstanding and overdue, documents waiting for signature, and recent activity, with jobs and clients in the sidebar."
          />
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features-title" className="bg-sidebar">
        <h2 id="features-title" className="sr-only">
          What Truss does
        </h2>
        <div className="mx-auto flex max-w-page flex-col gap-20 px-5 py-20 sm:px-8 md:gap-28 md:py-28">
          {FEATURES.map((feature, index) => {
            const imageLeft = index % 2 === 1;
            return (
              <article
                key={feature.title}
                className={`grid items-center gap-8 md:gap-14 ${imageLeft ? "md:grid-cols-[7fr_5fr]" : "md:grid-cols-[5fr_7fr]"}`}
              >
                <Reveal className={imageLeft ? "md:order-2" : ""}>
                  <span className={`inline-flex size-11 items-center justify-center rounded-control ${feature.tile}`}>
                    <feature.icon className="size-[22px]" />
                  </span>
                  <h3 className="mt-5 text-[28px] font-semibold leading-tight tracking-[-0.02em] sm:text-[32px]">{feature.title}</h3>
                  <p className="mt-4 text-[17px] leading-relaxed text-text-muted">{feature.body}</p>
                </Reveal>
                <Reveal from={imageLeft ? "left" : "right"} delay={80} className={imageLeft ? "md:order-1" : ""}>
                  <Parallax range={10}>
                    <BrowserFrame
                      src={feature.image.src}
                      width={feature.image.width}
                      height={feature.image.height}
                      sizes="(min-width: 1160px) 640px, (min-width: 768px) 58vw, 100vw"
                      alt={feature.alt}
                    />
                  </Parallax>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      {/* How it works: the steps appear one after another, and a line draws from each to the next. */}
      <section aria-labelledby="how-title">
        <div className="mx-auto max-w-page px-5 py-20 sm:px-8 md:py-24">
          <Reveal>
            <h2 id="how-title" className="text-center text-[28px] font-semibold tracking-[-0.02em] sm:text-[32px]">
              How it works
            </h2>
          </Reveal>
          <ol className="mt-12 flex flex-col gap-4 md:grid md:grid-cols-3 md:gap-5">
            {STEPS.map((item, index) => (
              <li key={item.title} className="relative flex gap-4 md:flex-col md:items-center md:gap-5">
                {index < STEPS.length - 1 && (
                  <Reveal
                    from="line"
                    delay={index * 160 + 220}
                    className="absolute -bottom-4 left-[15px] top-8 w-0.5 bg-accent md:bottom-auto md:left-[calc(50%+16px)] md:right-[calc(-50%-4px)] md:top-[15px] md:h-0.5 md:w-auto"
                  />
                )}
                <Reveal delay={index * 160} className="relative z-10 shrink-0">
                  <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full border-2 border-accent bg-white text-[14px] font-semibold text-accent-text tabular-nums">
                    {index + 1}
                  </span>
                </Reveal>
                <Reveal delay={index * 160 + 60} className="flex flex-1 self-stretch">
                  <div className="lift flex-1 rounded-card border border-border bg-white p-6">
                    <span className="inline-flex size-10 items-center justify-center rounded-control bg-soft text-text-primary">
                      <item.icon />
                    </span>
                    <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.01em]">
                      <span className="sr-only">Step {index + 1}: </span>
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-text-muted">{item.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
