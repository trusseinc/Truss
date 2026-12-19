import type { Metadata } from "next";
import { PlanCards } from "./PlanCards";
import { CheckIcon, DashIcon } from "@/components/Icons";
import { ButtonLink } from "@/components/Buttons";
import { JsonLd } from "@/components/JsonLd";
import { Split } from "@/components/Split";
import { SUMMARY, breadcrumbSchema, faqSchema, pageMetadata, softwareSchema } from "@/lib/seo";
import { APP_URL, CONTACT_EMAIL, TERMS_URL } from "@/lib/links";
import { ENTERPRISE_ABOVE, PLANS, PLATFORM_FEE_PERCENT, TRIAL_DAYS, YEARLY_DISCOUNT_PERCENT, price } from "@/lib/plans";

const DESCRIPTION = `Truss pricing: Free, Pro at ${price(PLANS.pro.baseCents)} a month and Business at ${price(PLANS.business.baseCents)} a month, ${YEARLY_DISCOUNT_PERCENT}% off yearly. Card and bank payments: ${PLATFORM_FEE_PERCENT}% Truss fee plus Stripe fees.`;

export const metadata: Metadata = pageMetadata({ title: "Truss Pricing: Free, Pro and Business Plans", description: DESCRIPTION, path: "/pricing" });

type Cell = string | boolean;

// Only what the app and the server limit by plan (plan_catalog, the change-order trigger, the public
// profile function, Stripe Checkout's trial, the yearly prices).
const ROWS: { label: string; cells: [Cell, Cell, Cell, Cell] }[] = [
  { label: "Users", cells: ["1", `Up to ${PLANS.pro.maxMembers}`, `Up to ${PLANS.business.maxMembers}`, `More than ${ENTERPRISE_ABOVE}`] },
  { label: "Documents sent a month", cells: [String(PLANS.free.documentsPerMonth), "Unlimited", "Unlimited", "Unlimited"] },
  { label: "Change orders", cells: [false, true, true, true] },
  { label: "Public profile page", cells: [false, true, true, true] },
  { label: "Additional users", cells: [false, `${price(PLANS.pro.seatCents)}/month each`, `${price(PLANS.business.seatCents)}/month each`, "By agreement"] },
  { label: `Yearly billing, ${YEARLY_DISCOUNT_PERCENT}% off the plan`, cells: [false, true, true, "By agreement"] },
  { label: `${TRIAL_DAYS}-day free trial`, cells: [false, true, true, false] },
];

const COLUMNS = ["Free", "Pro", "Business", "Enterprise"] as const;

// Answers from the code and the Terms (pay.trusspayroll.com/terms, section 5) only.
const FAQ: { q: string; a: string }[] = [
  {
    q: "Is there a free trial?",
    a: `Yes. New Pro and Business subscriptions, monthly or yearly, start with a ${TRIAL_DAYS}-day free trial. A payment method is collected when you start, and the first charge happens when the trial ends unless you cancel before then.`,
  },
  {
    q: "What counts toward the 3 documents a month on Free?",
    a: "Every document you send, such as an estimate or a contract, counted by calendar month in your company's time zone. A document you void later still counts, because it was sent. Invoices don't count: they are unlimited on every plan.",
  },
  {
    q: "What does it cost to take card and bank payments?",
    a: `On every plan, Truss takes ${PLATFORM_FEE_PERCENT}% of each card or bank payment, and Stripe charges its own processing fees. Your client pays the invoice amount and nothing more. The ${PLATFORM_FEE_PERCENT}% fee is not refunded if you later refund the payment.`,
  },
  {
    q: "How do additional users work?",
    a: `Pro and Business each include one user. Every additional active user is ${price(PLANS.pro.seatCents)} a month, always billed monthly, also on a yearly plan. Pro allows up to ${PLANS.pro.maxMembers} users and Business up to ${PLANS.business.maxMembers}. Adding or removing a user changes your next bill pro rata.`,
  },
  {
    q: "Can I cancel any time?",
    a: "Yes, from Settings, Plan & billing. Your plan stays active until the end of the period you paid for, then your company moves to Free. Nothing is deleted, but only one user keeps access. Fees already paid are not refundable, except where the law requires it.",
  },
  {
    q: "Does Truss hold my clients' money?",
    a: "No. Card and bank payments are made on your own Stripe account, and the money goes to your Stripe balance, less the Truss fee and Stripe's fees. Stripe pays it out to your bank on your Stripe payout schedule.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
          softwareSchema(),
          faqSchema(FAQ, "/pricing"),
        ]}
      />
      <section className="mx-auto max-w-page px-5 pb-24 pt-12 sm:px-8 sm:pt-20">
        <div className="mx-auto max-w-[720px] text-center">
          <Split as="h1" onLoad text="Pricing" className="display text-[64px] sm:text-[96px]" />
          <p data-rise="" className="mt-5 text-[18px] leading-relaxed text-text-muted sm:text-[20px]">
            Start free. Pro and Business add unlimited documents, change orders, teammates and your public profile page.
          </p>
          <p data-rise="" className="mx-auto mt-6 max-w-[620px] text-[15px] leading-relaxed text-text-muted">
            {SUMMARY}
          </p>
        </div>
        <PlanCards />
        <p className="mx-auto mt-10 max-w-[720px] text-center text-[15px] leading-relaxed text-text-muted">
          Card and bank payments carry the {PLATFORM_FEE_PERCENT}% Truss fee on every plan, plus Stripe&rsquo;s own
          processing fees. Prices are in US dollars, without sales tax.
        </p>
      </section>

      <section aria-labelledby="compare-title" className="bg-sidebar">
        <div className="mx-auto max-w-page px-5 py-24 sm:px-8 md:py-32">
          <Split id="compare-title" text="Compare plans" className="display text-center text-[44px] sm:text-[60px] lg:text-[72px]" />
          <div data-rise="" className="relative mt-14 overflow-x-auto rounded-card border border-border bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
              <caption className="sr-only">What each plan includes</caption>
              <thead>
                <tr>
                  <th scope="col" className="px-6 py-5 font-medium text-text-muted">
                    <span className="sr-only">Feature</span>
                  </th>
                  {COLUMNS.map((column) => (
                    <th key={column} scope="col" className="px-6 py-5 font-serif text-[22px] font-normal">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.label} className="border-t border-border">
                    <th scope="row" className="px-6 py-4 font-medium">
                      {row.label}
                    </th>
                    {row.cells.map((cell, index) => (
                      <td key={COLUMNS[index]} className="px-6 py-4 text-text-primary">
                        <CellValue value={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-center text-[14px] text-text-muted">
            Invoices are unlimited on every plan. Enterprise is priced by agreement:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="link-slide text-text-primary">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </section>

      <section aria-labelledby="faq-title">
        <div className="mx-auto max-w-[860px] px-5 py-24 sm:px-8 md:py-32">
          <Split id="faq-title" text="Questions" className="display text-center text-[44px] sm:text-[60px] lg:text-[72px]" />
          <div data-stagger="" className="mt-12 border-t border-border">
            {FAQ.map((item) => (
              <details key={item.q} data-rise="" className="border-b border-border">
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
          <p className="mt-8 text-[14px] text-text-muted">
            The full rules are in the{" "}
            <a href={TERMS_URL} className="link-slide text-text-primary">
              Terms of Service
            </a>
            .
          </p>
          <div data-rise="" className="mt-12 flex justify-center">
            <ButtonLink href={APP_URL} size="lg">
              Get started free
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

function CellValue({ value }: { value: Cell }) {
  if (value === true) {
    return (
      <>
        <CheckIcon className="size-5 text-text-primary" />
        <span className="sr-only">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <DashIcon className="size-5 text-text-muted" />
        <span className="sr-only">Not included</span>
      </>
    );
  }
  return <>{value}</>;
}
