"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ArrowUpRight } from "lucide-react";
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

const navText = "font-mono text-[0.8rem] uppercase tracking-[0.15em]";

/** Xane Media header: floating glass bar, Services and Industries mega menus, mobile sheet. */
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
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-5 py-2.5 transition-[background-color,border-color,box-shadow] duration-500 ${
          scrolled ? "glass" : "border border-transparent"
        }`}
      >
        <Link href="/" className="rounded-md py-1" aria-label="Xane Media home">
          <Logo />
        </Link>

        <NavigationMenu className="hidden xl:flex">
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuTrigger className={`${navText} bg-transparent text-paper/80 hover:bg-white/5 hover:text-paper data-[popup-open]:bg-white/5`}>
                Services
              </NavigationMenuTrigger>
              <NavigationMenuContent className="w-[min(92vw,58rem)] p-2">
                <div className="grid gap-2 md:grid-cols-[1fr_1fr_1fr_1fr]">
                  {groups.map((g) => (
                    <div key={g.label} className="rounded-2xl p-3">
                      <p className="eyebrow mb-3 text-[0.7rem]">{g.label}</p>
                      <ul className="grid gap-1">
                        {g.items.map((s) => (
                          <li key={s.slug}>
                            <NavigationMenuLink
                              render={<Link href={`/services/${s.slug}`} />}
                              className="block rounded-xl p-2.5 transition-colors hover:bg-white/6"
                            >
                              <span className="block text-sm font-medium text-paper">{s.title}</span>
                              <span className="mt-0.5 block text-xs leading-snug text-steel">{s.summary}</span>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between rounded-2xl bg-white/[0.04] px-4 py-3">
                  <p className="text-sm text-steel">Not sure which one you need? Tell us the problem.</p>
                  <NavigationMenuLink render={<Link href="/quote" />} className="font-mono text-xs uppercase tracking-[0.15em] text-signal hover:text-[#ff6b6b]">
                    Get a custom quote →
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className={`${navText} bg-transparent text-paper/80 hover:bg-white/5 hover:text-paper data-[popup-open]:bg-white/5`}>
                Industries
              </NavigationMenuTrigger>
              <NavigationMenuContent className="w-80 p-2">
                <ul className="grid gap-1">
                  {mediaIndustries.map((i) => (
                    <li key={i.slug}>
                      <NavigationMenuLink render={<Link href={`/industries/${i.slug}`} />} className="block rounded-xl p-2.5 hover:bg-white/6">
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
                  className={`${navText} inline-flex h-9 items-center rounded-full px-3 text-paper/80 transition-colors hover:bg-white/5 hover:text-paper aria-[current=page]:text-paper`}
                >
                  {l.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
            <NavigationMenuItem>
              <a href={site.experiencesUrl} className={`${navText} inline-flex h-9 items-center gap-1 rounded-full px-3 text-paper/80 hover:bg-white/5 hover:text-paper`}>
                Experiences <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <Magnetic>
            <Link
              href="/quote"
              className="hidden min-h-11 items-center rounded-full bg-signal px-5 text-sm font-semibold text-white transition-colors hover:bg-[#ff4a4a] sm:inline-flex whitespace-nowrap"
            >
              Get a quote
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
              <Logo className="mb-6" />
              <Accordion className="w-full">
                <AccordionItem value="services" className="border-line">
                  <AccordionTrigger className={`${navText} text-paper`}>Services</AccordionTrigger>
                  <AccordionContent>
                    {groups.map((g) => (
                      <div key={g.label} className="mb-3">
                        <p className="eyebrow mb-1 text-[0.7rem]">{g.label}</p>
                        {g.items.map((s) => (
                          <Link key={s.slug} href={`/services/${s.slug}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-xl px-2 text-paper/90 hover:bg-white/5">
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
                      <Link key={i.slug} href={`/industries/${i.slug}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-xl px-2 text-paper/90 hover:bg-white/5">
                        {i.title}
                      </Link>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <nav aria-label="Mobile" className="mt-2 grid">
                {plain.map((l) => (
                  <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`${navText} flex min-h-12 items-center border-b border-line text-paper/90`}>
                    {l.label}
                  </Link>
                ))}
                <a href={site.experiencesUrl} className={`${navText} flex min-h-12 items-center gap-1 border-b border-line text-paper/90`}>
                  Xane Experiences <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </nav>
              <Link href="/quote" onClick={() => setOpen(false)} className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-signal font-semibold text-white">
                Get a custom quote
              </Link>
              <a href={`tel:${site.phoneHref.replace("tel:", "")}`} className="mt-3 block text-center font-mono text-sm text-steel">
                {site.phone}
              </a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
