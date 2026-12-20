"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { site } from "@/lib/site";
import { experiencesAudiences, experiencesServiceGroups, experiencesServices, grouped, portfolio } from "@/content/sitemap";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const groups = grouped(experiencesServices, experiencesServiceGroups);
const plain = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/process", label: "How it works" },
  { href: "/about", label: "About" },
];
const navText = "whitespace-nowrap text-[0.68rem] font-medium uppercase tracking-[0.22em]";

export function ExpLogo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex flex-col items-center leading-none ${light ? "text-snow" : "text-pine"}`}>
      <span className="pl-[0.38em] font-serif text-[1.4rem] font-normal tracking-[0.38em]">XΛNE</span>
      <span className={`mt-1 pl-[0.52em] text-[0.48rem] font-medium tracking-[0.52em] ${light ? "text-snow/70" : "text-copper-deep"}`}>
        EXPERIENCES
      </span>
    </span>
  );
}

/** Xane Experiences header: quiet editorial bar, linen glass on scroll. */
export default function ExpHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled
          ? "border-pine/10 bg-snow/88 backdrop-blur-xl backdrop-saturate-150"
          : "border-pine/[0.06] bg-snow"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3.5 sm:px-6">
        <Link href="/" aria-label="Xane Experiences home" className="rounded-md py-0.5">
          <ExpLogo />
        </Link>

        <NavigationMenu className="hidden xl:flex">
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuTrigger className={`${navText} h-9 rounded-full bg-transparent px-3 text-pine/75 hover:bg-pine/[0.05] hover:text-pine data-[popup-open]:bg-pine/[0.05] data-[popup-open]:text-pine`}>
                Services
              </NavigationMenuTrigger>
              <NavigationMenuContent className="w-[min(92vw,44rem)] overflow-hidden rounded-2xl border border-pine/12 bg-linen p-0 shadow-[0_28px_70px_-28px_rgb(14_26_21/0.35)]">
                <div className="grid divide-y divide-pine/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                  {groups.map((g) => (
                    <div key={g.label} className="p-5">
                      <p className="exp-kicker mb-3.5">{g.label === "Run" ? "01 · Run the property" : "02 · Grow the bookings"}</p>
                      <ul className="grid gap-1">
                        {g.items.map((s) => (
                          <li key={s.slug}>
                            <NavigationMenuLink
                              render={<Link href={`/services/${s.slug}`} />}
                              className="group block rounded-xl p-2.5 transition-colors hover:bg-snow"
                            >
                              <span className="block font-serif text-[1.05rem] text-pine transition-colors group-hover:text-copper-deep">
                                {s.title}
                              </span>
                              <span className="mt-0.5 block text-xs font-light leading-snug text-ink-soft">
                                {s.summary}
                              </span>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className={`${navText} h-9 rounded-full bg-transparent px-3 text-pine/75 hover:bg-pine/[0.05] hover:text-pine data-[popup-open]:bg-pine/[0.05] data-[popup-open]:text-pine`}>
                Who we work with
              </NavigationMenuTrigger>
              <NavigationMenuContent className="w-80 rounded-2xl border border-pine/12 bg-linen p-2 shadow-[0_28px_70px_-28px_rgb(14_26_21/0.35)]">
                <ul className="grid gap-0.5">
                  {experiencesAudiences.map((a) => (
                    <li key={a.slug}>
                      <NavigationMenuLink
                        render={<Link href={`/for/${a.slug}`} />}
                        className="group block rounded-xl p-3 transition-colors hover:bg-snow"
                      >
                        <span className="block font-serif text-[1.05rem] text-pine transition-colors group-hover:text-copper-deep">
                          {a.title}
                        </span>
                        <span className="mt-0.5 block text-xs font-light text-ink-soft">{a.summary}</span>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {plain.map((l) => (
              <NavigationMenuItem key={l.href}>
                <NavigationMenuLink
                  render={<Link href={l.href} />}
                  className={`${navText} inline-flex h-9 items-center rounded-full px-3 text-pine/75 transition-colors hover:bg-pine/[0.05] hover:text-pine`}
                >
                  {l.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <Link
            href="/partner"
            className="hidden min-h-10 items-center gap-2 rounded-full bg-pine px-5 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-snow transition-colors hover:bg-pine-soft sm:inline-flex"
          >
            Request a free call
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-pine/15 text-pine xl:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(92vw,26rem)] overflow-y-auto border-pine/10 bg-snow p-6 text-pine">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="mb-6"><ExpLogo /></div>
              <Accordion className="w-full">
                <AccordionItem value="services" className="border-pine/10">
                  <AccordionTrigger className={navText}>Services</AccordionTrigger>
                  <AccordionContent>
                    {experiencesServices.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex min-h-11 items-center rounded-xl px-2 font-serif text-lg hover:bg-pine/[0.05]"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="for" className="border-pine/10">
                  <AccordionTrigger className={navText}>Who we work with</AccordionTrigger>
                  <AccordionContent>
                    {experiencesAudiences.map((a) => (
                      <Link
                        key={a.slug}
                        href={`/for/${a.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex min-h-11 items-center rounded-xl px-2 font-serif text-lg hover:bg-pine/[0.05]"
                      >
                        {a.title}
                      </Link>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <nav aria-label="Mobile" className="mt-2 grid">
                {[...plain, { href: "/insights", label: "Insights" }, { href: "/contact", label: "Contact" }].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`${navText} flex min-h-12 items-center border-b border-pine/10`}
                  >
                    {l.label}
                  </Link>
                ))}
                <a href={site.mediaUrl} className={`${navText} flex min-h-12 items-center justify-between border-b border-pine/10`}>
                  Xane Media <ArrowUpRight className="size-3.5 text-copper-deep" aria-hidden="true" />
                </a>
              </nav>
              <Link
                href="/partner"
                onClick={() => setOpen(false)}
                className="mt-6 flex min-h-12 items-center justify-center gap-2 rounded-full bg-pine text-[0.72rem] font-medium uppercase tracking-[0.2em] text-snow"
              >
                Request a free call
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <p className="mt-6 text-center text-xs font-light text-ink-soft">
                {portfolio.length} partner properties across the valley
              </p>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
