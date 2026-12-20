/**
 * The plans, exactly as the app sells them. Source of truth: the backend's `plan_catalog` table
 * (TrussiOS supabase/migrations/20261204000000_plan_catalog.sql and 20261204200000_yearly_billing.sql),
 * the same numbers as the iPhone app's PlanCatalog and the web app's PLAN_CATALOG, and the Terms
 * (pay.trusspayroll.com/terms, section 5). If those change, change this file.
 */
export type PlanId = "free" | "pro" | "business";
export type Interval = "monthly" | "yearly";

export interface PlanTerms {
  id: PlanId;
  title: string;
  /** Active users allowed, the primary user included. */
  maxMembers: number;
  /** Monthly base price in cents; it includes one user. */
  baseCents: number;
  /** Yearly base price in cents (10 % off twelve months). Additional users are always billed monthly. */
  baseCentsYearly: number;
  /** Each additional active user, per month, in cents. */
  seatCents: number;
  /** Documents sent per calendar month; null = unlimited. */
  documentsPerMonth: number | null;
}

export const PLANS: Readonly<Record<PlanId, PlanTerms>> = {
  free: { id: "free", title: "Free", maxMembers: 1, baseCents: 0, baseCentsYearly: 0, seatCents: 0, documentsPerMonth: 3 },
  pro: { id: "pro", title: "Pro", maxMembers: 5, baseCents: 1999, baseCentsYearly: 21589, seatCents: 999, documentsPerMonth: null },
  business: { id: "business", title: "Business", maxMembers: 75, baseCents: 4999, baseCentsYearly: 53989, seatCents: 999, documentsPerMonth: null },
};

export const YEARLY_DISCOUNT_PERCENT = 10;
/** The free trial on new Pro and Business plans: the billing function's TRIAL_PERIOD_DAYS (7 since 2026-12-19). */
export const TRIAL_DAYS = 7;
/** Next to every way of starting the trial (the billing function's trialNotice, shown on Stripe Checkout too). */
export const TRIAL_NOTICE = `Card required. You won't be charged until your ${TRIAL_DAYS}-day trial ends. Cancel anytime before then.`;
export const PLATFORM_FEE_PERCENT = 1;
/** More users than Business holds (75, the owner included, since 2026-12-20; it was 100) is Enterprise: contact us. */
export const ENTERPRISE_ABOVE = PLANS.business.maxMembers;

/** "$19.99"; whole dollars drop the cents ("$0"). */
export function price(cents: number): string {
  const dollars = cents / 100;
  return Number.isInteger(dollars) ? `$${dollars}` : `$${dollars.toFixed(2)}`;
}

/** The base price shown "per month": the monthly price, or a twelfth of the yearly one, rounded to the cent. */
export function perMonthCents(plan: PlanTerms, interval: Interval): number {
  return interval === "yearly" ? Math.round(plan.baseCentsYearly / 12) : plan.baseCents;
}
