import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/Buttons";

export const metadata: Metadata = {
  // Next.js adds noindex to every 404 response itself.
  title: { absolute: "Page not found | Truss" },
};

const LINKS = [
  { label: "E-signature", href: "/e-signature" },
  { label: "Invoicing", href: "/invoicing" },
  { label: "Payments", href: "/payments" },
  { label: "Change orders", href: "/change-orders" },
  { label: "Pricing", href: "/pricing" },
  { label: "Guides", href: "/guides" },
  { label: "About Truss", href: "/about-truss" },
  { label: "Team", href: "/team" },
];

export default function NotFound() {
  return (
    <section className="mx-auto max-w-page px-5 py-32 text-center sm:px-8">
      <h1 className="display text-[40px] sm:text-[52px] lg:text-[64px]">This page doesn&rsquo;t exist</h1>
      <p className="mt-4 text-[18px] text-text-muted">The address may be wrong, or the page has moved. These might help:</p>
      <ul className="mx-auto mt-10 flex max-w-[680px] flex-wrap justify-center gap-3">
        {LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="pill inline-flex h-11 items-center rounded-full border border-border bg-white px-5 text-[15px] font-medium text-text-primary">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex justify-center">
        <ButtonLink href="/">Go to Home</ButtonLink>
      </div>
    </section>
  );
}
