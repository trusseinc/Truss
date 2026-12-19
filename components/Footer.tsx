import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { APP_URL, CONTACT_EMAIL, PRIVACY_URL, TERMS_URL } from "@/lib/links";

const linkClass = "link-slide text-[15px] text-text-muted hover:text-text-primary";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Home", href: "/" },
      { label: "Pricing", href: "/pricing" },
      { label: "Log in", href: APP_URL },
      { label: "Get started", href: APP_URL },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Team", href: "/team" },
      { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: PRIVACY_URL },
      { label: "Terms", href: TERMS_URL },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-page px-5 pb-10 pt-16 sm:px-8">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <Link href="/" aria-label="Truss home" className="self-start rounded-control">
            <Wordmark />
          </Link>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-3 md:gap-x-20">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-muted">{column.title}</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/") ? (
                        <Link href={link.href} className={linkClass}>
                          {link.label}
                        </Link>
                      ) : (
                        <a href={link.href} className={linkClass}>
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="mt-16 text-[14px] text-text-muted">© 2026 Trusse, Inc.</p>
      </div>
    </footer>
  );
}
