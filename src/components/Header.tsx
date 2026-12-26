"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import Logo from "./Logo";
import Magnetic from "./Magnetic";
import { site } from "@/lib/site";
import { grouped, mediaIndustries, mediaServiceGroups, mediaServices } from "@/content/sitemap";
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

const groups = grouped(mediaServices, mediaServiceGroups);
const plain = [
  { href: "/work", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const navText = "font-mono text-[0.72rem] uppercase tracking-[0.16em]";

/** Xane Media header: floating architectural glass bar, mega menus, mobile sheet. */
export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-4 py-2 transition-[background-color,border-color,box-shadow] duration-500 sm:px-5 ${
          scrolled
            ? "glass-strong"
            : "border border-white/[0.06] bg-void/45 backdrop-blur-md"
        }`}
      >
        <div className="flex items-center gap-4">
          <Link href="/" className="rounded-md py-1" aria-label="Xane Media home">
            <Logo />
          </Link>
          <span className="hidden items-center gap-2 border-l border-line pl-4 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-steel 2xl:inline-flex">
            <span aria-hidden="true" className="pulse-dot size-1.5 rounded-full bg-signal" />
            Kullu · HP
          </span>
        </div>

        <NavigationMenu className="hidden xl:flex">
          <NavigationMenuList className="gap-0.5">
            <NavigationMenuItem>
              <NavigationMenuTrigger className={`${navText} h-9 rounded-full bg-transparent px-3 text-paper/75 hover:bg-white/[0.06] hover:text-paper data-[popup-open]:bg-white/[0.06] data-[popup-open]:text-paper`}>
                Services
              </NavigationMenuTrigger>
              <NavigationMenuContent className="w-[min(92vw,60rem)] overflow-hidden rounded-2xl border border-line-strong bg-graphite/95 p-0 shadow-[0_32px_90px_-24px_rgb(0_0_0/0.95)] backdrop-blur-2xl">
                <div className="grid divide-y divide-line md:grid-cols-4 md:divide-x md:divide-y-0">
                  {groups.map((g, gi) => (
                    <div key={g.label} className="p-4">
                      <p className="mb-3 flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.18em] text-signal">
                        <span>{g.label}</span>
                        <span className="text-steel/60">0{gi + 1}</span>
                      </p>
                      <ul className="grid gap-1">
                        {g.items.map((s) => (
                          <li key={s.slug}>
                            <NavigationMenuLink
                              render={<Link href={`/services/${s.slug}`} />}
                              className="group block rounded-xl p-2.5 transition-colors hover:bg-white/[0.05]"
                            >
                              <span className="block text-[0.84rem] font-medium text-paper transition-colors group-hover:text-white">{s.title}</span>
                              <span className="mt-0.5 block text-[0.72rem] leading-snug text-steel">{s.summary}</span>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-void/60 px-5 py-3.5">
                  <p className="text-xs text-steel">Not sure which system fits your business? Tell us the bottleneck.</p>
                  <NavigationMenuLink
                    render={<Link href="/quote" />}
                    className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-signal transition-colors hover:text-[#ff6b6b]"
                  >
                    Get a custom quote <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className={`${navText} h-9 rounded-full bg-transparent px-3 text-paper/75 hover:bg-white/[0.06] hover:text-paper data-[popup-open]:bg-white/[0.06] data-[popup-open]:text-paper`}>
                Industries
              </NavigationMenuTrigger>
              <NavigationMenuContent className="w-80 rounded-2xl border border-line-strong bg-graphite/95 p-2 shadow-[0_32px_90px_-24px_rgb(0_0_0/0.95)] backdrop-blur-2xl">
                <ul className="grid gap-0.5">
                  {mediaIndustries.map((i) => (
                    <li key={i.slug}>
                      <NavigationMenuLink
                        render={<Link href={`/industries/${i.slug}`} />}
                        className="block rounded-xl p-3 transition-colors hover:bg-white/[0.05]"
                      >
                        <span className="block text-sm font-medium text-paper">{i.title}</span>
                        <span className="mt-0.5 block text-xs text-steel">{i.summary}</span>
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
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`${navText} inline-flex h-9 items-center rounded-full px-3 text-paper/75 transition-colors hover:bg-white/[0.06] hover:text-paper aria-[current=page]:bg-white/[0.08] aria-[current=page]:text-paper`}
                >
                  {l.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}

            <NavigationMenuItem>
              <a
                href={site.experiencesUrl}
                className={`${navText} inline-flex h-9 items-center gap-1 rounded-full px-3 text-paper/65 transition-colors hover:bg-white/[0.06] hover:text-paper`}
              >
                Experiences <ArrowUpRight className="size-3.5 text-signal" aria-hidden="true" />
              </a>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <Magnetic>
            <Link
              href="/quote"
              className="hidden min-h-10 items-center gap-2 whitespace-nowrap rounded-full bg-signal px-5 text-[0.8rem] font-semibold tracking-tight text-white shadow-[0_8px_28px_-8px_rgb(255_46_46/0.75)] transition-[background-color,transform] duration-200 hover:bg-[#ff4242] active:scale-[0.98] sm:inline-flex"
            >
              Get a quote
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </Magnetic>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="glass inline-flex h-11 w-11 items-center justify-center rounded-full text-paper xl:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(92vw,26rem)] overflow-y-auto border-line bg-graphite p-6 text-paper">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo className="mb-6 h-11" />
              <Accordion className="w-full">
                <AccordionItem value="services" className="border-line">
                  <AccordionTrigger className={`${navText} text-paper`}>Services</AccordionTrigger>
                  <AccordionContent>
                    {groups.map((g, gi) => (
                      <div key={g.label} className="mb-4">
                        <p className="eyebrow mb-1.5 text-[0.66rem]">0{gi + 1} · {g.label}</p>
                        {g.items.map((s) => (
                          <Link
                            key={s.slug}
                            href={`/services/${s.slug}`}
                            onClick={() => setOpen(false)}
                            className="flex min-h-11 items-center rounded-lg px-2 text-sm text-paper/90 transition-colors hover:bg-white/[0.06]"
                          >
                            {s.title}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="industries" className="border-line">
                  <AccordionTrigger className={`${navText} text-paper`}>Industries</AccordionTrigger>
                  <AccordionContent>
                    {mediaIndustries.map((i) => (
                      <Link
                        key={i.slug}
                        href={`/industries/${i.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex min-h-11 items-center rounded-lg px-2 text-sm text-paper/90 transition-colors hover:bg-white/[0.06]"
                      >
                        {i.title}
                      </Link>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <nav aria-label="Mobile" className="mt-2 grid">
                {plain.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`${navText} flex min-h-12 items-center border-b border-line text-paper/85`}
                  >
                    {l.label}
                  </Link>
                ))}
                <a
                  href={site.experiencesUrl}
                  className={`${navText} flex min-h-12 items-center justify-between border-b border-line text-paper/85`}
                >
                  Xane Experiences
                  <ArrowUpRight className="size-4 text-signal" aria-hidden="true" />
                </a>
              </nav>
              <Link
                href="/quote"
                onClick={() => setOpen(false)}
                className="mt-6 flex min-h-12 items-center justify-center gap-2 rounded-full bg-signal text-sm font-semibold text-white"
              >
                Get a custom quote
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <a href={site.phoneHref} className="mt-4 block text-center font-mono text-xs text-steel">
                {site.phone}
              </a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
