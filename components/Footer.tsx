import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { pagesOfKind } from "@/lib/content/registry";
import { APP_URL, CONTACT_EMAIL, PRIVACY_URL, TERMS_URL } from "@/lib/links";

const linkClass = "link-slide text-[15px] text-text-muted hover:text-text-primary";

type Column = { title: string; links: { label: string; href: string }[] };

const toLinks = (kind: Parameters<typeof pagesOfKind>[0]) => pagesOfKind(kind).map((page) => ({ label: page.navLabel, href: page.path }));

/** Every page of the site is linked from here (built from lib/content/registry.ts). */
function columns(): Column[] {
  return [
    {
      title: "Product",
      links: [
        { label: "Home", href: "/" },
        { label: "Pricing", href: "/pricing" },
        ...toLinks("platform"),
        { label: "Log in", href: APP_URL },
        { label: "Get started", href: APP_URL },
      ],
    },
    { title: "Features", links: toLinks("feature") },
    { title: "Trades", links: toLinks("trade") },
    { title: "Guides", links: [{ label: "All guides", href: "/guides" }, ...toLinks("guide")] },
    { title: "Compare", links: toLinks("compare") },
    {
      title: "Company",
      links: [
        ...toLinks("company"),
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
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-page px-5 pb-10 pt-16 sm:px-8">
        <Link href="/" aria-label="Truss home" className="inline-block rounded-control">
          <Wordmark />
        </Link>
        <nav aria-label="Footer" className="mt-12 grid grid-cols-2 gap-x-10 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
          {columns().map((column) => (
            <div key={column.title}>
              <h2 className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-muted">{column.title}</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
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
        <p className="mt-16 text-[14px] text-text-muted">© 2026 Trusse, Inc.</p>
      </div>
    </footer>
  );
}
