"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, primaryCta } from "@/lib/site";
import { Wordmark } from "./ui/Mark";
import { DemoButton } from "./ui/DemoButton";

/** Section 4.1 — compacts slightly on scroll. Nothing more. */
export function Nav() {
  const [compact, setCompact] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-paper/85 backdrop-blur-md transition-[border-color,background-color] duration-300 ${
        compact ? "border-rule" : "border-transparent"
      }`}
    >
      <div
        className={`shell flex items-center justify-between transition-[height] duration-300 ease-out ${
          compact ? "h-14" : "h-[72px]"
        }`}
      >
        <Link href="/" className="shrink-0" aria-label="Kratya — home">
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ink-70 transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <DemoButton
            label={primaryCta}
            source="nav"
            className="hidden py-2.5 text-[13px] sm:inline-flex"
          />
          <button
            type="button"
            className="-mr-2 rounded-sm p-2 text-ink lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div id="mobile-nav" className="fixed inset-0 top-0 z-50 bg-paper lg:hidden">
          <div className="shell flex h-[72px] items-center justify-between">
            <Wordmark />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="-mr-2 rounded-sm p-2"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Primary mobile" className="shell mt-4 flex flex-col">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-rule py-4 text-xl font-medium tracking-[-0.02em]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-6">
              <DemoButton label={primaryCta} source="nav-mobile" className="w-full" />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
