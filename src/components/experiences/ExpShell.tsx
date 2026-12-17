import Link from "next/link";
import { experiencesServices } from "@/content/sitemap";
import { site } from "@/lib/site";

const nav = [
  ["/services", "Services"],
  ["/portfolio", "Portfolio"],
  ["/process", "How it works"],
  ["/about", "About"],
  ["/insights", "Insights"],
];

/**
 * Frame for every Xane Experiences page until its real design lands.
 * Links are written without the /experiences prefix: the proxy maps them.
 */
export default function ExpShell({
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
      <header className="sticky top-0 z-40 border-b border-pine/10 bg-snow/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="flex flex-col items-center leading-none text-pine" aria-label="Xane Experiences home">
            <span className="text-2xl font-medium tracking-[0.35em]">XΛNE</span>
            <span className="mt-1 text-[0.55rem] font-light tracking-[0.5em]">EXPERIENCES</span>
          </Link>
          <nav aria-label="Main" className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.25em] text-pine/80">
            {nav.map(([href, label]) => (
              <Link key={href} href={href} className="hover:text-pine">{label}</Link>
            ))}
          </nav>
          <Link href="/partner" className="inline-flex min-h-11 items-center rounded-full bg-pine px-5 text-xs uppercase tracking-[0.2em] text-snow hover:bg-pine/90">
            Partner with us
          </Link>
        </div>
      </header>
      <main className="mx-auto min-h-[70vh] max-w-7xl px-6 pb-24 pt-20">
        <p className="text-xs uppercase tracking-[0.35em] text-copper-deep">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.4rem,5vw,4.5rem)] font-light leading-[1.05] text-pine">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-ink-soft">{intro}</p>}
        <div className="mt-12">{children}</div>
      </main>
      <footer className="bg-night text-snow/80">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
          <div>
            <p className="text-xl tracking-[0.35em] text-snow">XΛNE</p>
            <p className="mt-1 text-[0.6rem] tracking-[0.5em]">EXPERIENCES</p>
            <p className="mt-6 max-w-xs text-sm font-light">Hotel, resort and restaurant management from Kullu, Himachal Pradesh.</p>
          </div>
          <nav aria-label="Services" className="grid content-start gap-2 text-sm">
            {experiencesServices.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="hover:text-snow">{s.title}</Link>
            ))}
          </nav>
          <div className="grid content-start gap-2 text-sm">
            <Link href="/partner" className="hover:text-snow">Partner with us</Link>
            <Link href="/contact" className="hover:text-snow">Contact</Link>
            <Link href="/privacy" className="hover:text-snow">Privacy</Link>
            <Link href="/terms" className="hover:text-snow">Terms</Link>
            <a href={site.mediaUrl} className="hover:text-snow">Xane Media ↗</a>
            <p className="mt-4 font-light">{site.address.street}, {site.address.city} · {site.phone}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export function ExpLinkGrid({ items, base }: { items: { slug: string; title: string; summary: string }[]; base: string }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <li key={i.slug}>
          <Link href={`${base}/${i.slug}`} className="block h-full rounded-3xl border border-pine/10 bg-white p-7 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-28px_rgb(31_58_46/0.45)]">
            <p className="font-serif text-2xl text-pine">{i.title}</p>
            <p className="mt-2 text-sm font-light text-ink-soft">{i.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
