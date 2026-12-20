import Link from "next/link";
import ExpHeader, { ExpLogo } from "./ExpHeader";
import { experiencesAudiences, experiencesServices } from "@/content/sitemap";
import { site, waLink } from "@/lib/site";

/**
 * Frame for Xane Experiences pages: header, a hero (breadcrumb, serif h1,
 * sub-line, optional photo on the right), the body, footer.
 * Links are written without the /experiences prefix: the proxy maps them.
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
        <section className="pb-16 pt-14 sm:pb-20 sm:pt-20">
          <div className={`mx-auto grid w-full max-w-7xl items-center gap-12 px-6 ${aside ? "lg:grid-cols-[1.05fr_0.95fr]" : ""}`}>
            <div>
              <nav aria-label="Breadcrumb" className="rise mb-6 text-sm font-light text-ink-soft">
                <Link href="/" className="hover:text-pine">Home</Link>
                <span aria-hidden="true" className="mx-2">/</span>
                {crumbHref ? <Link href={crumbHref} className="hover:text-pine">{eyebrow}</Link> : <span className="text-pine">{eyebrow}</span>}
              </nav>
              <h1 className="rise max-w-4xl text-balance font-serif text-[clamp(2.5rem,5.4vw,4.8rem)] font-light leading-[1.03] tracking-[-0.015em] text-pine" style={{ animationDelay: "0.05s" }}>
                {title}
              </h1>
              {intro && (
                <p className="rise mt-6 max-w-2xl text-pretty text-lg font-light leading-relaxed text-ink-soft" style={{ animationDelay: "0.1s" }}>{intro}</p>
              )}
            </div>
            {aside && <div className="rise" style={{ animationDelay: "0.15s" }}>{aside}</div>}
          </div>
        </section>
        <div className="mx-auto w-full max-w-7xl px-6 pb-24">{children}</div>
      </main>
      <ExpFooter />
    </>
  );
}

export function ExpFooter() {
  return (
    <footer className="bg-night text-snow/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-block"><ExpLogo light /></div>
          <p className="mt-6 max-w-xs text-sm font-light leading-relaxed">Hotel, resort and restaurant management from Kullu, Himachal Pradesh. Part of Xane Media.</p>
        </div>
        <nav aria-label="Services" className="grid content-start gap-2 text-sm font-light">
          <p className="mb-1 text-[0.68rem] uppercase tracking-[0.3em] text-snow">Services</p>
          {experiencesServices.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="hover:text-snow">{s.title}</Link>
          ))}
        </nav>
        <nav aria-label="Who we work with" className="grid content-start gap-2 text-sm font-light">
          <p className="mb-1 text-[0.68rem] uppercase tracking-[0.3em] text-snow">Who we work with</p>
          {experiencesAudiences.map((a) => (
            <Link key={a.slug} href={`/for/${a.slug}`} className="hover:text-snow">{a.title}</Link>
          ))}
          <p className="mb-1 mt-5 text-[0.68rem] uppercase tracking-[0.3em] text-snow">Company</p>
          {[["/portfolio", "Portfolio"], ["/process", "How it works"], ["/about", "About"], ["/insights", "Insights"], ["/contact", "Contact"]].map(([h, l]) => (
            <Link key={h} href={h} className="hover:text-snow">{l}</Link>
          ))}
        </nav>
        <div className="grid content-start gap-2 text-sm font-light">
          <p className="mb-1 text-[0.68rem] uppercase tracking-[0.3em] text-snow">Contact</p>
          <a href={waLink("Hi Xane Experiences, I'd like to talk about my property.")} className="hover:text-snow">WhatsApp {site.phone}</a>
          <a href={site.phoneHref} className="hover:text-snow">Call {site.phone}</a>
          <a href={`mailto:${site.email}`} className="hover:text-snow">{site.email}</a>
          <a href={site.mapsUrl} className="hover:text-snow">{site.address.street}, {site.address.city}, {site.address.region} {site.address.postal}</a>
          <Link href="/partner" className="mt-3 inline-flex min-h-11 w-fit items-center rounded-full border border-snow/25 px-5 text-[0.7rem] uppercase tracking-[0.2em] text-snow hover:border-snow/60">
            Request a free call
          </Link>
        </div>
      </div>
      <div className="border-t border-snow/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs font-light">
          <p>© Xane Experiences · Kullu, Himachal Pradesh</p>
          <p className="flex gap-5">
            <Link href="/privacy" className="hover:text-snow">Privacy</Link>
            <Link href="/terms" className="hover:text-snow">Terms</Link>
            <a href={site.mediaUrl} className="hover:text-snow">Xane Media ↗</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function ExpLinkGrid({ items, base, four = false }: { items: { slug: string; title: string; summary: string }[]; base: string; four?: boolean }) {
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${four ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((i) => (
        <li key={i.slug}>
          <Link href={`${base}/${i.slug}`} className="group flex h-full flex-col justify-between gap-6 rounded-3xl border border-pine/10 bg-white p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgb(31_58_46/0.45)]">
            <span>
              <span className="block font-serif text-2xl text-pine">{i.title}</span>
              <span className="mt-2 block text-sm font-light text-ink-soft">{i.summary}</span>
            </span>
            <span aria-hidden="true" className="text-copper-deep transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
