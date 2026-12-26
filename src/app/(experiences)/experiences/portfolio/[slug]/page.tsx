import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import ExpShell from "@/components/experiences/ExpShell";
import Reveal from "@/components/experiences/ExpReveal";
import { CloseCta } from "@/components/experiences/ExpBlocks";
import { portfolio } from "@/content/sitemap";
import { expHome, expPortfolioCopy } from "@/content/copy/experiences";

export function generateStaticParams() {
  return portfolio.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = portfolio.find((p) => p.slug === slug);
  return e ? { title: e.title, description: expPortfolioCopy[slug]?.intro, alternates: { canonical: `/portfolio/${slug}` } } : {};
}

export default async function Page({ params }: PageProps<"/experiences/portfolio/[slug]">) {
  const { slug } = await params;
  const i = portfolio.findIndex((p) => p.slug === slug);
  const e = portfolio[i];
  const c = expPortfolioCopy[slug];
  if (!e || !c) notFound();
  const next = portfolio[(i + 1) % portfolio.length];
  const links = [e.website && { label: "Website", href: e.website }, e.instagram && { label: "Instagram", href: e.instagram }].filter(
    (l): l is { label: string; href: string } => Boolean(l),
  );

  return (
    <ExpShell
      eyebrow="Portfolio"
      crumbHref="/portfolio"
      title={e.title}
      intro={c.intro}
      aside={
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
          <Image src={e.image} alt={e.title} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
      }
    >
      <section className="grid gap-12 border-t border-pine/10 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="font-serif text-3xl font-light text-pine">The property</h2>
          <dl className="mt-6 divide-y divide-pine/10 border-y border-pine/10">
            <div className="flex justify-between gap-6 py-4 font-light"><dt className="text-ink-soft">Location</dt><dd className="text-right text-pine">{e.location}</dd></div>
            {c.facts.slice(1).map((f) => (
              <div key={f} className="py-4 font-light text-pine"><dd>{f}</dd></div>
            ))}
          </dl>
          {links.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-pine/20 px-4 text-sm text-pine hover:border-pine/40">
                    {l.label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {e.gallery.length > 1 && (
          <ul className="grid grid-cols-2 gap-4">
            {e.gallery.slice(1).map((src, n) => (
              <li key={src} className={e.gallery.length === 4 && n === 0 ? "col-span-2" : n % 2 === 1 ? "mt-8" : ""}>
                <Reveal delay={n * 0.06}>
                  <div className={`relative overflow-hidden rounded-3xl ${e.gallery.length === 4 && n === 0 ? "aspect-[16/9]" : "aspect-[4/5]"}`}>
                    <Image src={src} alt={`${e.title}, photo ${n + 2}`} fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Link href={`/portfolio/${next.slug}`} className="group flex items-center justify-between gap-6 border-y border-pine/10 py-8">
        <span>
          <span className="block text-[0.68rem] uppercase tracking-[0.28em] text-copper-deep">Next property</span>
          <span className="mt-2 block font-serif text-3xl font-light text-pine">{next.title}</span>
        </span>
        <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full border border-pine/20 text-pine transition-[background-color,color,transform] group-hover:translate-x-1 group-hover:bg-pine group-hover:text-snow">→</span>
      </Link>

      <CloseCta tone="exp" href="/partner" label={expHome.primary} heading={expHome.close.heading} body={expHome.close.body} />
    </ExpShell>
  );
}
