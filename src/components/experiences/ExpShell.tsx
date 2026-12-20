import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/BrandLogo";
import ExpHeader, { ExpLogo } from "./ExpHeader";
import { experiencesAudiences, experiencesServices } from "@/content/sitemap";
import { site, waLink } from "@/lib/site";

/**
 * Editorial frame for Xane Experiences inner pages: sticky header, calm serif
 * hero with optional photo, content body, and deep midnight-pine footer.
 */
export default function ExpShell({
  eyebrow,
  crumbHref,
  title,
  intro,
  aside,
  children,
}: {
  eyebrow: string;
  crumbHref?: string;
  title: string;
  intro?: string;
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <>
      <ExpHeader />
      <main>
        <section className="paper-grain border-b border-pine/10 pb-16 pt-14 sm:pb-20 sm:pt-20">
          <div className={`mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-6 ${aside ? "lg:grid-cols-[1.05fr_0.95fr]" : ""}`}>
            <div>
              <nav aria-label="Breadcrumb" className="rise mb-6 flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.22em] text-ink-soft">
                <Link href="/" className="transition-colors hover:text-pine">Home</Link>
                <span aria-hidden="true" className="text-pine/25">/</span>
                {crumbHref ? (
                  <Link href={crumbHref} className="transition-colors hover:text-pine">{eyebrow}</Link>
                ) : (
                  <span className="text-copper-deep">{eyebrow}</span>
                )}
              </nav>
              <h1
                className="rise max-w-4xl text-balance font-serif text-[clamp(2.5rem,5.4vw,4.9rem)] font-light leading-[1.02] tracking-[-0.025em] text-pine"
                style={{ animationDelay: "0.05s" }}
              >
                {title}
              </h1>
              {intro && (
                <p
                  className="rise mt-6 max-w-2xl text-pretty text-base font-light leading-relaxed text-ink-soft sm:text-lg"
                  style={{ animationDelay: "0.1s" }}
                >
                  {intro}
                </p>
              )}
            </div>
            {aside && <div className="rise" style={{ animationDelay: "0.15s" }}>{aside}</div>}
          </div>
        </section>
        <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-4 sm:px-6">{children}</div>
      </main>
      <ExpFooter />
    </>
  );
}

export function ExpFooter() {
  return (
    <footer className="relative overflow-hidden bg-night text-snow/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="inline-block"><ExpLogo light /></div>
          <p className="mt-6 max-w-xs text-sm font-light leading-relaxed text-snow/65">
            Hotel, resort and restaurant management from Kullu, Himachal Pradesh. Part of Xane Media.
          </p>
        </div>

        <nav aria-label="Services" className="grid content-start gap-2.5 text-sm font-light">
          <p className="mb-1 text-[0.65rem] font-medium uppercase tracking-[0.26em] text-copper">Services</p>
          {experiencesServices.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="transition-colors hover:text-snow">{s.title}</Link>
          ))}
        </nav>

        <nav aria-label="Who we work with" className="grid content-start gap-2.5 text-sm font-light">
          <p className="mb-1 text-[0.65rem] font-medium uppercase tracking-[0.26em] text-copper">Who we work with</p>
          {experiencesAudiences.map((a) => (
            <Link key={a.slug} href={`/for/${a.slug}`} className="transition-colors hover:text-snow">{a.title}</Link>
          ))}
          <p className="mb-1 mt-5 text-[0.65rem] font-medium uppercase tracking-[0.26em] text-copper">Company</p>
          {[["/portfolio", "Portfolio"], ["/process", "How it works"], ["/about", "About"], ["/insights", "Insights"], ["/contact", "Contact"]].map(([h, l]) => (
            <Link key={h} href={h} className="transition-colors hover:text-snow">{l}</Link>
          ))}
        </nav>

        <div className="grid content-start gap-2.5 text-sm font-light">
          <p className="mb-1 text-[0.65rem] font-medium uppercase tracking-[0.26em] text-copper">Contact</p>
          <a href={waLink("Hi Xane Experiences, I'd like to talk about my property.")} className="inline-flex items-center gap-2 transition-colors hover:text-snow">
            <BrandIcon brand="whatsapp" size={14} /> WhatsApp {site.phone}
          </a>
          <a href={site.phoneHref} className="transition-colors hover:text-snow">Call {site.phone}</a>
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-snow">{site.email}</a>
          <a href={site.mapsUrl} className="leading-relaxed text-snow/65 transition-colors hover:text-snow">
            {site.address.street}, {site.address.city}, {site.address.region} {site.address.postal}
          </a>
          <Link
            href="/partner"
            className="mt-4 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-snow/25 px-5 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-snow transition-colors hover:border-copper hover:text-copper"
          >
            Request a free call
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="border-t border-snow/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs font-light text-snow/55 sm:px-6">
          <p>© Xane Experiences · Kullu, Himachal Pradesh</p>
          <p className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-snow">Privacy</Link>
            <Link href="/terms" className="transition-colors hover:text-snow">Terms</Link>
            <a href={site.mediaUrl} className="inline-flex items-center gap-1 transition-colors hover:text-snow">
              Xane Media <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function ExpLinkGrid({ items, base, four = false }: { items: { slug: string; title: string; summary: string }[]; base: string; four?: boolean }) {
  return (
    <ul className={`mt-8 grid gap-5 sm:grid-cols-2 ${four ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((i, idx) => (
        <li key={i.slug}>
          <Link
            href={`${base}/${i.slug}`}
            className="group flex h-full flex-col justify-between gap-8 rounded-2xl border border-pine/10 bg-linen p-7 transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-copper/40 hover:shadow-[0_24px_48px_-28px_rgb(23_43_34/0.35)]"
          >
            <span>
              <span className="font-serif text-sm italic text-copper">0{idx + 1}</span>
              <span className="mt-3 block font-serif text-2xl font-normal text-pine transition-colors group-hover:text-copper-deep">
                {i.title}
              </span>
              <span className="mt-2 block text-sm font-light leading-relaxed text-ink-soft">{i.summary}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[0.66rem] font-medium uppercase tracking-[0.22em] text-copper-deep">
              View details <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
