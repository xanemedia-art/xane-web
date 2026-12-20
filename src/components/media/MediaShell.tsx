import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/BrandLogo";
import Header from "@/components/Header";
import Logo from "@/components/Logo";
import { mediaIndustries, mediaLocations, mediaServices } from "@/content/sitemap";
import { site } from "@/lib/site";

/**
 * Architectural frame for Xane Media inner pages:
 * floating header, refined breadcrumb + display hero, subtle ambient bloom,
 * page content, and full-width studio footer.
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
        <section className="relative overflow-hidden border-b border-line pb-16 pt-36 sm:pb-20 sm:pt-44">
          <div aria-hidden="true" className="arch-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_75%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-24 h-[28rem] w-[28rem] rounded-full bg-signal/10 blur-[140px]" />
          <div className={`relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-6 ${aside ? "lg:grid-cols-[1.05fr_0.95fr]" : ""}`}>
            <div>
              <nav aria-label="Breadcrumb" className="rise mb-6 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-steel">
                <Link href="/" className="transition-colors hover:text-paper">Home</Link>
                <span aria-hidden="true" className="text-steel/40">/</span>
                {crumbHref ? (
                  <Link href={crumbHref} className="transition-colors hover:text-paper">{eyebrow}</Link>
                ) : (
                  <span className="text-signal">{eyebrow}</span>
                )}
              </nav>
              <h1
                className="rise max-w-4xl text-balance font-display text-[clamp(2.35rem,5.2vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-paper"
                style={{ animationDelay: "0.05s" }}
              >
                {title}
              </h1>
              {intro && (
                <p
                  className="rise mt-6 max-w-2xl text-pretty text-base leading-relaxed text-steel sm:text-lg"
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
      <MediaFooter />
    </>
  );
}

export function MediaFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-graphite">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-5">
        <div className="flex flex-col justify-between gap-6">
          <div>
            <Logo className="text-2xl" />
            <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-steel">
              Estd. {site.founded} · Kullu, HP
            </p>
            <p className="mt-3 max-w-[16rem] text-xs leading-relaxed text-steel/85">
              Websites, CRMs, databases and automation built under one roof.
            </p>
          </div>
          <Link
            href="/quote"
            className="inline-flex min-h-10 w-fit items-center gap-1.5 rounded-full border border-line-strong bg-white/[0.03] px-4 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper transition-colors hover:border-signal/60 hover:bg-signal/10"
          >
            Start a project <ArrowUpRight className="size-3.5 text-signal" aria-hidden="true" />
          </Link>
        </div>

        <nav aria-label="Services" className="grid content-start gap-2.5 text-sm text-steel">
          <p className="mb-1 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-paper">Services</p>
          {mediaServices.slice(0, 7).map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="transition-colors hover:text-paper">{s.title}</Link>
          ))}
        </nav>

        <nav aria-label="More services" className="grid content-start gap-2.5 text-sm text-steel">
          <p className="mb-1 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-paper">&nbsp;</p>
          {mediaServices.slice(7).map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="transition-colors hover:text-paper">{s.title}</Link>
          ))}
        </nav>

        <nav aria-label="Industries and locations" className="grid content-start gap-2.5 text-sm text-steel">
          <p className="mb-1 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-paper">Industries</p>
          {mediaIndustries.map((i) => (
            <Link key={i.slug} href={`/industries/${i.slug}`} className="transition-colors hover:text-paper">{i.title}</Link>
          ))}
          <p className="mb-1 mt-5 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-paper">Where we work</p>
          {mediaLocations.map((l) => (
            <Link key={l.slug} href={`/locations/${l.slug}`} className="transition-colors hover:text-paper">{l.title}</Link>
          ))}
        </nav>

        <nav aria-label="Company" className="grid content-start gap-2.5 text-sm text-steel">
          <p className="mb-1 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-paper">Company</p>
          {[
            ["/work", "Work"], ["/process", "Process"], ["/about", "About"], ["/blog", "Blog"], ["/faq", "FAQ"],
            ["/quote", "Get a quote"], ["/contact", "Contact"], ["/privacy", "Privacy"], ["/terms", "Terms"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="transition-colors hover:text-paper">{label}</Link>
          ))}
          <a href={site.experiencesUrl} className="inline-flex items-center gap-1 transition-colors hover:text-paper">
            Xane Experiences <ArrowUpRight className="size-3.5 text-signal" aria-hidden="true" />
          </a>
          <a href={site.instagram} className="inline-flex items-center gap-2 transition-colors hover:text-paper">
            <BrandIcon brand="instagram" size={14} /> Instagram <ArrowUpRight className="size-3.5 text-steel" aria-hidden="true" />
          </a>
        </nav>
      </div>

      {/* Subtle architectural ghost watermark */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden px-4 text-center">
        <p className="translate-y-[18%] font-[family-name:var(--font-logo)] text-[clamp(3.2rem,14vw,12rem)] font-extrabold leading-none tracking-[-0.04em] text-white/[0.025]">
          XΛNE MEDiΛ
        </p>
      </div>

      <address className="relative border-t border-line bg-void/60 px-5 py-5 text-center font-mono text-[0.68rem] not-italic tracking-[0.06em] text-steel/80">
        {site.address.street}, {site.address.city}, {site.address.region} {site.address.postal} · {site.phone} · {site.email}
      </address>
    </footer>
  );
}

/** A crisp architectural grid of links, used by hub pages. */
export function LinkGrid({ items, base }: { items: { slug: string; title: string; summary: string }[]; base: string }) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i, idx) => (
        <li key={i.slug}>
          <Link
            href={`${base}/${i.slug}`}
            className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-line bg-graphite p-6 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-panel"
          >
            <div>
              <span className="font-mono text-[0.65rem] tabular-nums text-signal">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-paper">{i.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-steel">{i.summary}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.15em] text-steel transition-colors group-hover:text-paper">
              Explore <ArrowUpRight className="size-3.5 text-signal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
