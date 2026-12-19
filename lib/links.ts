/** Every address the site links to, in one place. */
export const APP_URL = "https://app.trusspayroll.com";
export const PRIVACY_URL = "https://pay.trusspayroll.com/privacy";
export const TERMS_URL = "https://pay.trusspayroll.com/terms";
export const CONTACT_EMAIL = "TrussHQ@gmail.com";
export const ENTERPRISE_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Truss Enterprise")}`;
export const SITE_URL = "https://www.trusspayroll.com";

/**
 * The company's profiles elsewhere (LinkedIn, X, the App Store listing…), for the Organization's
 * sameAs in the structured data. Empty until they are confirmed: add the full URLs here.
 */
export const SAME_AS: string[] = [];

/** Search engine site-verification codes (config, not secret). Each tag is left out while empty. */
export const GSC_VERIFICATION = (process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "").trim();
export const BING_VERIFICATION = (process.env.NEXT_PUBLIC_BING_VERIFICATION ?? "").trim();

/**
 * The App Store listing, from the NEXT_PUBLIC_APP_STORE_URL setting (config, not a secret). While it
 * is empty the App Store badge is hidden everywhere. It is read when the site is built.
 */
export const APP_STORE_URL = (process.env.NEXT_PUBLIC_APP_STORE_URL ?? "").trim();

export const TABS = [
  { label: "Home", href: "/" },
  { label: "Pricing", href: "/pricing" },
  { label: "Team", href: "/team" },
] as const;
