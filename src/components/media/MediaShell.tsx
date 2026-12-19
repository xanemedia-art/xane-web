import Link from "next/link";
import Header from "@/components/Header";
import Logo from "@/components/Logo";
import { mediaIndustries, mediaLocations, mediaServices } from "@/content/sitemap";
import { site } from "@/lib/site";

/**
 * Frame for every Xane Media inner page until its real design lands.
 * Phase 0 skeleton: header, a titled section, and a footer with every link.
 */
export default function MediaShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="mx-auto min-h-[70vh] max-w-7xl px-6 pb-24 pt-40">
        <p className="eyebrow">{`// ${eyebrow}`}</p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.05]">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel">{intro}</p>}
        <div className="mt-12">{children}</div>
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
