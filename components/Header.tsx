"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/Wordmark";
import { ButtonLink } from "@/components/Buttons";
import { CloseIcon, MenuIcon } from "@/components/Icons";
import { APP_URL, TABS } from "@/lib/links";

/** Sticky white header: Wordmark, the three tabs in the centre, Log in and Get started. A menu under 768 px. */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // The menu remembers the page it was opened on, so navigating to another page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenOn(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40">
      {/* The light blurred background and the bottom border fade in once the page scrolls. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 border-b border-border bg-white/80 backdrop-blur-md transition-opacity duration-200 ${
          scrolled || open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="mx-auto flex h-16 max-w-page items-center px-5 sm:px-8">
        <div className="flex flex-1 basis-0 items-center">
          <Link href="/" aria-label="Truss home" className="rounded-control">
            <Wordmark />
          </Link>
        </div>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {TABS.map((tab) => (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  aria-current={isActive(tab.href) ? "page" : undefined}
                  className={`link-hover rounded-control px-3 py-2 text-[15px] ${
                    isActive(tab.href) ? "font-semibold text-text-primary" : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  {tab.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-1 basis-0 items-center justify-end gap-2">
          <a href={APP_URL} className="link-hover hidden rounded-control px-3 py-2 text-[15px] font-medium text-text-primary md:inline-block">
            Log in
          </a>
          <ButtonLink href={APP_URL} className="hidden md:inline-flex">
            Get started
          </ButtonLink>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-control border border-control-border text-text-primary md:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="site-menu" aria-label="Main" className="border-t border-border px-5 pb-5 pt-2 md:hidden">
          <ul className="flex flex-col">
            {TABS.map((tab) => (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  aria-current={isActive(tab.href) ? "page" : undefined}
                  className={`block rounded-control px-2 py-3 text-[17px] ${isActive(tab.href) ? "font-semibold text-text-primary" : "text-text-muted"}`}
                >
                  {tab.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={APP_URL} className="block rounded-control px-2 py-3 text-[17px] text-text-muted">
                Log in
              </a>
            </li>
          </ul>
          <ButtonLink href={APP_URL} size="lg" className="mt-3 w-full">
            Get started
          </ButtonLink>
        </nav>
      )}
    </header>
  );
}
