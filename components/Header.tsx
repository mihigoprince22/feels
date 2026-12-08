"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Wordmark from "./Wordmark";
import ThemeToggle from "./ThemeToggle";
import { whatsappHref } from "@/data/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/menu/", label: "Menu" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/whats-brewing/", label: "What's Brewing" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Find Us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-primary/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex min-h-11 items-center" aria-label="Feels — home">
          <Wordmark className="text-3xl" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`flex min-h-11 items-center whitespace-nowrap rounded-full px-3 text-[15px] font-medium hover:bg-bg-surface xl:px-4 ${
                isActive(item.href) ? "underline decoration-feels-accent decoration-2 underline-offset-8" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle className="ml-2" />
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 flex min-h-11 items-center whitespace-nowrap rounded-full bg-btn-primary px-5 font-semibold text-btn-primary-text hover:bg-btn-primary-hover"
          >
            Book a table
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-bg-surface"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-border-subtle bg-bg-primary px-4 pb-6 pt-2 lg:hidden"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`flex min-h-12 items-center border-b border-border-subtle text-lg ${
                isActive(item.href) ? "font-bold" : "font-medium"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-btn-primary px-5 font-semibold text-btn-primary-text"
          >
            Book a table on WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
