import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { APP_URL, CONTACT_EMAIL, PRIVACY_URL, TABS, TERMS_URL } from "@/lib/links";

const linkClass = "link-hover rounded-control text-[15px] text-text-muted hover:text-text-primary";

export function Footer() {
  return (
    <footer className="border-t border-border bg-sidebar">
      <div className="mx-auto max-w-page px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <Link href="/" aria-label="Truss home" className="self-start rounded-control">
            <Wordmark />
          </Link>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
            <ul className="flex flex-col gap-3">
              {TABS.map((tab) => (
                <li key={tab.href}>
                  <Link href={tab.href} className={linkClass}>
                    {tab.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-col gap-3">
              <li>
                <a href={APP_URL} className={linkClass}>
                  Log in
                </a>
              </li>
              <li>
                <a href={PRIVACY_URL} className={linkClass}>
                  Privacy
                </a>
              </li>
              <li>
                <a href={TERMS_URL} className={linkClass}>
                  Terms
                </a>
              </li>
            </ul>
            <ul className="col-span-2 flex flex-col gap-3 sm:col-span-1">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-10 text-[14px] text-text-muted">© 2026 Trusse, Inc.</p>
      </div>
    </footer>
  );
}
