import Link from "next/link";
import Header from "@/components/Header";
import Logo from "@/components/Logo";
import { mediaIndustries, mediaLocations, mediaServices } from "@/content/sitemap";
import { site } from "@/lib/site";

/**
 * Frame for Xane Media inner pages: header, a hero (breadcrumb, h1, sub-line,
 * optional visual on the right), the page body, footer. `eyebrow` is shown as
 * the breadcrumb trail, never as a label above the heading.
 */
export default function MediaShell({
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
      <Header />
      <main>
        <section className="relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
          <div aria-hidden="true" className="pointer-events-none absolute -right-48 -top-24 h-[32rem] w-[32rem] rounded-full bg-signal/12 blur-[140px]" />
          <div className={`relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 ${aside ? "lg:grid-cols-[1.05fr_0.95fr]" : ""}`}>
            <div>
              <nav aria-label="Breadcrumb" className="rise mb-6 text-sm text-steel">
                <Link href="/" className="hover:text-paper">Home</Link>
                <span aria-hidden="true" className="mx-2">/</span>
                {crumbHref ? (
                  <Link href={crumbHref} className="hover:text-paper">{eyebrow}</Link>
                ) : (
                  <span className="text-paper/80">{eyebrow}</span>
                )}
              </nav>
              <h1 className="rise max-w-4xl text-balance font-display text-[clamp(2.3rem,5vw,4.4rem)] font-extrabold leading-[1.03] tracking-[-0.025em]" style={{ animationDelay: "0.05s" }}>
                {title}
              </h1>
              {intro && (
                <p className="rise mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-steel" style={{ animationDelay: "0.1s" }}>{intro}</p>
              )}
            </div>
            {aside && <div className="rise" style={{ animationDelay: "0.15s" }}>{aside}</div>}
          </div>
        </section>
        <div className="mx-auto w-full max-w-7xl px-6 pb-24">{children}</div>
      </main>
      <MediaFooter />
    </>
  );
}

export function MediaFooter() {
  return (
    <footer className="border-t border-line bg-graphite/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <Logo className="text-2xl" />
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-steel">Estd. {site.founded} · Kullu</p>
        </div>
        <nav aria-label="Services" className="grid content-start gap-2 text-sm text-steel">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper">Services</p>
          {mediaServices.slice(0, 7).map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="hover:text-paper">{s.title}</Link>
          ))}
        </nav>
        <nav aria-label="More services" className="grid content-start gap-2 text-sm text-steel">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper">&nbsp;</p>
          {mediaServices.slice(7).map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="hover:text-paper">{s.title}</Link>
          ))}
        </nav>
        <nav aria-label="Industries and locations" className="grid content-start gap-2 text-sm text-steel">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper">Industries</p>
          {mediaIndustries.map((i) => (
            <Link key={i.slug} href={`/industries/${i.slug}`} className="hover:text-paper">{i.title}</Link>
          ))}
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-paper">Where we work</p>
          {mediaLocations.map((l) => (
            <Link key={l.slug} href={`/locations/${l.slug}`} className="hover:text-paper">{l.title}</Link>
          ))}
        </nav>
        <nav aria-label="Company" className="grid content-start gap-2 text-sm text-steel">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper">Company</p>
          {[
            ["/work", "Work"], ["/process", "Process"], ["/about", "About"], ["/blog", "Blog"], ["/faq", "FAQ"],
            ["/quote", "Get a quote"], ["/contact", "Contact"], ["/privacy", "Privacy"], ["/terms", "Terms"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="hover:text-paper">{label}</Link>
          ))}
          <a href={site.experiencesUrl} className="hover:text-paper">Xane Experiences ↗</a>
          <a href={site.instagram} className="hover:text-paper">Instagram ↗</a>
        </nav>
      </div>
      <address className="border-t border-line px-6 py-6 text-center font-mono text-xs not-italic text-steel/80">
        {site.address.street}, {site.address.city}, {site.address.region} {site.address.postal} · {site.phone}
      </address>
    </footer>
  );
}

/** A grid of links, used by hub pages in the skeleton. */
export function LinkGrid({ items, base }: { items: { slug: string; title: string; summary: string }[]; base: string }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <li key={i.slug}>
          <Link href={`${base}/${i.slug}`} className="glass block h-full rounded-3xl p-6 transition-transform hover:-translate-y-0.5">
            <p className="font-display text-lg font-semibold">{i.title}</p>
            <p className="mt-2 text-sm text-steel">{i.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
