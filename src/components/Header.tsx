"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import Magnetic from "./Magnetic";
import { site } from "@/lib/site";

const links = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-5 py-3 transition-all duration-500 ${
          scrolled ? "glass" : "border border-transparent"
        }`}
      >
        <Link href="/" className="rounded-md" aria-label="Xane Media home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 font-mono text-[0.8rem] uppercase tracking-[0.15em] md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-paper/80 transition-colors hover:text-paper">
              {l.label}
            </Link>
          ))}
          <a href={site.experiencesUrl} className="text-paper/80 transition-colors hover:text-paper">
            Experiences ↗
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic>
            <Link
              href="/quote"
              className="hidden min-h-11 items-center rounded-full bg-signal px-5 text-sm font-semibold text-white transition-colors hover:bg-[#ff4a4a] sm:inline-flex"
            >
              Get a quote
            </Link>
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="glass inline-flex h-11 w-11 items-center justify-center rounded-full md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" stroke="currentColor" strokeWidth="1.6" fill="none">
              {open ? <path d="M3 3l12 12M15 3L3 15" /> : <path d="M2 5h14M2 13h14" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="glass mx-auto mt-2 max-w-7xl rounded-3xl p-4 md:hidden">
          {[...links, { href: site.experiencesUrl, label: "Experiences ↗" }, { href: "/quote", label: "Get a quote" }].map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center rounded-2xl px-4 font-mono text-sm uppercase tracking-[0.15em] text-paper/90 hover:bg-white/5"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
