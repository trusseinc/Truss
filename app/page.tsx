import type { Metadata } from "next";
import { AppStoreBadge } from "@/components/AppStoreBadge";
import { BrowserFrame } from "@/components/BrowserFrame";
import { ButtonLink } from "@/components/Buttons";
import { CallToAction } from "@/components/CallToAction";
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
  },
  {
    title: "Signed in minutes",
    body: "Clients sign from a link on any phone or computer, and Truss tracks the signing order. When everyone has signed, a sealed PDF with a certificate of completion is ready.",
    image: { src: "/screens/recipients.png", width: 2200, height: 1180 },
    alt: "A contract's recipients in Truss: the client, first in the signing order, marked Needs to sign, with options to copy the signing link or text it.",
  },
  {
    title: "Get paid faster",
    body: "Send invoices your clients can pay by card or bank through Stripe. Paid in cash, check, Zelle or Venmo instead? Record it, and the job stays up to date.",
    image: { src: "/screens/invoice.png", width: 2360, height: 1345 },
    alt: "An invoice in Truss: $5,000 due, marked Overdue, with its total and a Mark as paid button.",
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

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-page px-5 pb-16 pt-14 sm:px-8 sm:pt-20 md:pb-24">
        <div className="mx-auto max-w-[760px] text-center">
          <h1 className="text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[52px] md:text-[60px]">
            Sign contracts and get paid, all in one place.
          </h1>
          <p className="mx-auto mt-5 max-w-[640px] text-[17px] leading-relaxed text-text-muted sm:text-[19px]">
            Truss is built for contractors: send estimates, contracts and change orders for e-signature, then invoice and
            collect by card or bank, from your phone or your computer.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={APP_URL} size="lg">
              Get started free
            </ButtonLink>
            <AppStoreBadge height={48} />
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-[1080px] sm:mt-16">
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
      <section aria-labelledby="features-title" className="border-t border-border">
        <h2 id="features-title" className="sr-only">
          What Truss does
        </h2>
        <div className="mx-auto flex max-w-page flex-col gap-20 px-5 py-20 sm:px-8 md:gap-28 md:py-28">
          {FEATURES.map((feature, index) => (
            <article
              key={feature.title}
              className={`grid items-center gap-8 md:gap-14 ${index % 2 === 1 ? "md:grid-cols-[7fr_5fr]" : "md:grid-cols-[5fr_7fr]"}`}
            >
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] sm:text-[32px]">{feature.title}</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-text-muted">{feature.body}</p>
              </div>
              <div className={index % 2 === 1 ? "md:order-1" : ""}>
                <BrowserFrame
                  src={feature.image.src}
                  width={feature.image.width}
                  height={feature.image.height}
                  sizes="(min-width: 1160px) 640px, (min-width: 768px) 58vw, 100vw"
                  alt={feature.alt}
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-title" className="border-t border-border bg-sidebar">
        <div className="mx-auto max-w-page px-5 py-20 sm:px-8 md:py-24">
          <h2 id="how-title" className="text-center text-[28px] font-semibold tracking-[-0.02em] sm:text-[32px]">
            How it works
          </h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
            {STEPS.map((step, index) => (
              <li key={step.title} className="rounded-card border border-border bg-white p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-control bg-soft text-text-primary">
                    <step.icon />
                  </span>
                  <span className="text-[14px] font-medium text-text-muted">Step {index + 1}</span>
                </div>
                <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.01em]">{step.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
