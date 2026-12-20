"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/Wordmark";
import { ButtonLink } from "@/components/Buttons";
import { CloseIcon, MenuIcon } from "@/components/Icons";
import { APP_URL, TABS } from "@/lib/links";

/**
 * The bar across the top: the Wordmark on the left, Home, Pricing and Team in the centre, Log in and
 * a Get started pill on the right; a menu under 768 px, where Home, Pricing, Team and Log in are one
 * list in one style. It is the page's own warm colour, with a hairline once the page has scrolled.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // The menu remembers the page it was opened on, so navigating to another page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the menu and gives focus back to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  // Every link in the phone menu, Log in included: one size, the current page dark and the rest gray.
  const menuLink = (current: boolean) =>
    `block rounded-control px-1 py-3 text-[28px] font-medium leading-tight tracking-[-0.01em] ${current ? "text-text-primary" : "text-text-muted"}`;

  return (
    <header className="sticky top-0 z-40">
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 border-b bg-bg transition-[border-color] duration-300 ${
          scrolled || open ? "border-border" : "border-transparent"
        }`}
      />
      <div className="mx-auto flex h-[72px] max-w-page items-center px-5 sm:px-8">
        <div className="flex flex-1 basis-0 items-center">
          <Link href="/" aria-label="Truss home" className="rounded-control">
            <Wordmark />
          </Link>
        </div>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {TABS.map((tab) => (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  aria-current={isActive(tab.href) ? "page" : undefined}
                  className={`link-slide text-[15px] ${isActive(tab.href) ? "font-medium text-text-primary" : "text-text-muted hover:text-text-primary"}`}
                >
                  {tab.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-1 basis-0 items-center justify-end gap-5">
          <a href={APP_URL} className="link-slide hidden text-[15px] font-medium text-text-primary md:inline-block">
            Log in
          </a>
          <ButtonLink href={APP_URL} className="hidden md:inline-flex">
            Get started
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-control-border bg-white text-text-primary md:hidden"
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
        <nav id="site-menu" aria-label="Main" className="border-b border-border bg-bg px-5 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {TABS.map((tab) => (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  aria-current={isActive(tab.href) ? "page" : undefined}
                  className={menuLink(isActive(tab.href))}
                >
                  {tab.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={APP_URL} className={menuLink(false)}>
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
