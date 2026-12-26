import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ExpShell, { ExpLinkGrid } from "@/components/experiences/ExpShell";
import { ExpGhost, ExpHead, ExpPhoto } from "@/components/experiences/ExpKit";
import Reveal from "@/components/experiences/ExpReveal";
import { CloseCta } from "@/components/experiences/ExpBlocks";
import { expHome, expPages } from "@/content/copy/experiences";
import { experiencesAudiences, portfolio } from "@/content/sitemap";
import { expPageImage } from "@/content/exp-visuals";
import { site } from "@/lib/site";

const c = expPages.about;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/about" } };

export default function Page() {
  const [part, where] = c.sections ?? [];
  return (
    <ExpShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub} aside={<ExpPhoto {...expPageImage.about} priority />}>
      {part && (
        <section aria-labelledby="part-h" className="grid gap-12 border-t border-pine/10 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <ExpHead id="part-h" heading={part.heading} body={part.body} />
            <a href={site.mediaUrl} className="mt-8 inline-flex min-h-11 items-center gap-2 text-copper-deep underline-offset-4 hover:underline">
              Visit Xane Media <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-pine/10 bg-pine/10">
              {[["100+", "clients served"], ["2020", "founded in Kullu"]].map(([n, l]) => (
                <div key={l} className="bg-snow p-7 sm:p-9">
                  <dt className="sr-only">{l}</dt>
                  <dd>
                    <span className="block font-serif text-5xl font-light text-pine sm:text-6xl">{n}</span>
                    <span className="mt-2 block text-[0.7rem] uppercase tracking-[0.28em] text-copper-deep">{l}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>
      )}

      <section aria-labelledby="props-h" className="border-t border-pine/10 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal><ExpHead id="props-h" heading={expHome.portfolio.heading} body={expHome.portfolio.body} /></Reveal>
          <ExpGhost href="/portfolio">{expHome.secondary}</ExpGhost>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {portfolio.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 0.04}>
                <Link href={`/portfolio/${p.slug}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                    <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 15vw, (min-width: 640px) 30vw, 45vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]" />
                  </div>
                  <p className="mt-3 font-serif text-lg leading-snug text-pine transition-colors group-hover:text-copper-deep">{p.title}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="for-h" className="border-t border-pine/10 py-20">
        <Reveal><ExpHead id="for-h" heading={expPages.for.h1} body={expPages.for.sub} /></Reveal>
        <div className="mt-12"><ExpLinkGrid items={experiencesAudiences} base="/for" four /></div>
      </section>

      {where && (
        <section aria-labelledby="where-h" className="grid gap-10 border-t border-pine/10 py-20 lg:grid-cols-2">
          <ExpHead id="where-h" heading={where.heading} body={where.body} />
          <div className="flex flex-wrap items-start gap-4 lg:justify-end">
            <a href={site.mapsUrl} className="inline-flex min-h-14 items-center gap-2 rounded-full border border-pine/20 px-8 text-[0.78rem] uppercase tracking-[0.2em] text-pine transition-colors hover:border-pine/40 hover:bg-pine/5">
              Open in Maps <span aria-hidden="true">↗</span>
            </a>
            <ExpGhost href="/contact">Contact</ExpGhost>
          </div>
        </section>
      )}

      <CloseCta tone="exp" href="/partner" label={expHome.primary} heading={expHome.close.heading} body={expHome.close.body} />
    </ExpShell>
  );
}
