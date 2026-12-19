"use client";

import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/Buttons";
import { CheckIcon } from "@/components/Icons";
import { APP_URL, ENTERPRISE_MAILTO } from "@/lib/links";
import { EASE_OUT, prefersReducedMotion } from "@/lib/motion";
import { ENTERPRISE_ABOVE, PLANS, PLATFORM_FEE_PERCENT, TRIAL_DAYS, YEARLY_DISCOUNT_PERCENT, perMonthCents, price, type Interval, type PlanTerms } from "@/lib/plans";

/** The Monthly / Yearly switch and the four plan cards. Every plan button goes to the app. */
export function PlanCards() {
  const [interval, setBilling] = useState<Interval>("monthly");

  return (
    <div className="mt-10">
      <div className="flex justify-center">
        {/* Two equal halves, so the white pill only slides (transform) between them. */}
        <div role="group" aria-label="Billing period" className="relative inline-grid grid-cols-2 rounded-full border border-border bg-white p-1">
          <span
            aria-hidden="true"
            className="absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-full bg-ink transition-transform duration-300 motion-reduce:transition-none"
            style={{ transform: interval === "yearly" ? "translateX(100%)" : "none", transitionTimingFunction: EASE_OUT }}
          />
          {(["monthly", "yearly"] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={interval === value}
              onClick={() => setBilling(value)}
              className={`relative h-10 rounded-full px-5 text-[15px] transition-colors duration-200 ${
                interval === value ? "font-medium text-on-ink" : "text-text-muted hover:text-text-primary"
              }`}
            >
              {value === "monthly" ? "Monthly" : `Yearly, save ${YEARLY_DISCOUNT_PERCENT}%`}
            </button>
          ))}
        </div>
      </div>

      <ul data-stagger="" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li data-rise="">
          <Card title="Free" amount="$0" cadence="forever" note={null} button="Get started free">
            <Feature>1 user</Feature>
            <Feature>{PLANS.free.documentsPerMonth} documents a month</Feature>
            <Feature>Unlimited invoices</Feature>
            <Feature>Card and bank payments at the {PLATFORM_FEE_PERCENT}% fee</Feature>
          </Card>
        </li>
        <li data-rise="">
          <PaidCard plan={PLANS.pro} interval={interval} featured>
            <Feature>Up to {PLANS.pro.maxMembers} users</Feature>
            <Feature>Unlimited documents</Feature>
            <Feature>Change orders</Feature>
            <Feature>Public profile page</Feature>
          </PaidCard>
        </li>
        <li data-rise="">
          <PaidCard plan={PLANS.business} interval={interval}>
            <Feature>Up to {PLANS.business.maxMembers} users</Feature>
            <Feature>Everything in Pro</Feature>
            <Feature>Built for crews and office staff</Feature>
          </PaidCard>
        </li>
        <li data-rise="">
          <Card title="Enterprise" amount="Contact us" cadence={null} note="Priced for your team." button="Contact us" href={ENTERPRISE_MAILTO}>
            <Feature>More than {ENTERPRISE_ABOVE} users</Feature>
            <Feature>Everything in Business</Feature>
            <Feature>Onboarding and priority support</Feature>
          </Card>
        </li>
      </ul>
    </div>
  );
}

function PaidCard({ plan, interval, featured = false, children }: { plan: PlanTerms; interval: Interval; featured?: boolean; children: React.ReactNode }) {
  const note =
    interval === "yearly"
      ? `Billed ${price(plan.baseCentsYearly)} a year, 1 user included. Additional users ${price(plan.seatCents)}/month each, always billed monthly.`
      : `1 user included. Additional users ${price(plan.seatCents)}/month each, up to ${plan.maxMembers} users.`;
  return (
    <Card
      title={plan.title}
      amount={<CountingPrice cents={perMonthCents(plan, interval)} />}
      cadence="/month"
      note={note}
      trial={`${TRIAL_DAYS}-day free trial`}
      button="Get started"
      featured={featured}
    >
      {children}
    </Card>
  );
}

function Card({
  title,
  amount,
  cadence,
  note,
  trial,
  button,
  href = APP_URL,
  featured = false,
  children,
}: {
  title: string;
  amount: React.ReactNode;
  cadence: string | null;
  note: string | null;
  trial?: string;
  button: string;
  href?: string;
  featured?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-label={`${title} plan`}
      className={`lift flex h-full flex-col rounded-card bg-white p-7 ${featured ? "border-[1.5px] border-brand" : "border border-border"}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="display text-[32px]">{title}</h2>
        {featured && <span className="rounded-full bg-accent px-3 py-1 text-[13px] font-medium text-ink">Recommended</span>}
      </div>
      <p className="mt-4 flex items-baseline gap-1">
        <span className="text-[36px] font-medium leading-none tracking-[-0.02em] tabular-nums">{amount}</span>
        {cadence && <span className="text-[15px] text-text-muted">{cadence}</span>}
      </p>
      <p className="mt-3 min-h-[88px] text-[14px] leading-snug text-text-muted">
        {note}
        {trial && <span className="mt-1 block font-medium text-text-primary">{trial}</span>}
      </p>
      <ButtonLink href={href} kind={featured ? "primary" : "secondary"} className="mt-6 w-full">
        {button}
      </ButtonLink>
      <ul className="mt-6 flex flex-col gap-2.5 border-t border-border pt-5 text-[15px]">{children}</ul>
    </section>
  );
}

function Feature({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2.5">
      <CheckIcon className="mt-[2px] size-[18px] shrink-0 text-text-primary" />
      <span>{children}</span>
    </li>
  );
}

/** A price that counts to its new value in 300 ms when the billing period changes (at once with reduce-motion). */
function CountingPrice({ cents }: { cents: number }) {
  const [shown, setShown] = useState(cents);
  const from = useRef(cents);

  useEffect(() => {
    const start = from.current;
    if (start === cents) return;
    if (prefersReducedMotion()) {
      from.current = cents;
      const id = requestAnimationFrame(() => setShown(cents));
      return () => cancelAnimationFrame(id);
    }
    const began = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(1, (now - began) / 300);
      const eased = 1 - (1 - t) ** 3;
      const value = t === 1 ? cents : Math.round(start + (cents - start) * eased);
      from.current = value;
      setShown(value);
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [cents]);

  // Mid-count values keep their cents, so the width doesn't jump on a whole dollar.
  return <>{shown === cents ? price(shown) : `$${(shown / 100).toFixed(2)}`}</>;
}
