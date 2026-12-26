import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ExpShell from "@/components/experiences/ExpShell";
import { ExpHead, ExpPhoto } from "@/components/experiences/ExpKit";
import Reveal from "@/components/experiences/ExpReveal";
import { Cards, CloseCta } from "@/components/experiences/ExpBlocks";
import { experiencesAudiences, experiencesServices, find, portfolio } from "@/content/sitemap";
import { expAudienceCopy, expHome, expPages } from "@/content/copy/experiences";
import { expAudienceVisual, expServiceImage } from "@/content/exp-visuals";

export function generateStaticParams() {
  return Object.keys(expAudienceCopy).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/for/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = expAudienceCopy[slug];
  return c ? { title: c.h1, description: c.metaDescription, alternates: { canonical: `/for/${slug}` } } : {};
}

export default async function Page({ params }: PageProps<"/experiences/for/[slug]">) {
  const { slug } = await params;
  const c = expAudienceCopy[slug];
  const v = expAudienceVisual[slug];
  if (!c || !v) notFound();
  const services = c.services.map((s) => find(experiencesServices, s)).filter((e) => e !== undefined);
  const examples = v.examples.map((s) => portfolio.find((p) => p.slug === s)).filter((p) => p !== undefined);
  const others = experiencesAudiences.filter((a) => a.slug !== slug);
  return (
    <ExpShell eyebrow={expPages.for.eyebrow} crumbHref="/for" title={c.h1} intro={c.sub} aside={<ExpPhoto src={v.src} alt={v.alt} priority />}>
      <section aria-labelledby="needs-h" className="border-t border-pine/10 py-20">
        <Reveal><ExpHead id="needs-h" heading="What these properties need" /></Reveal>
        <div className="mt-12"><Cards tone="exp" items={c.needs} numbered /></div>
      </section>

      {examples.length > 0 && (
        <section aria-labelledby="ex-h" className="border-t border-pine/10 py-20">
          <Reveal><ExpHead id="ex-h" heading={expHome.portfolio.heading} /></Reveal>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {examples.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={i * 0.06}>
                  <Link href={`/portfolio/${p.slug}`} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem]">
                      <Image src={p.image} alt={p.title} fill sizes="(min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
                    </div>
                    <p className="mt-4 text-[0.68rem] uppercase tracking-[0.28em] text-copper-deep">{p.location}</p>
                    <p className="mt-1 font-serif text-2xl text-pine transition-colors group-hover:text-copper-deep">{p.title}</p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="svc-h" className="border-t border-pine/10 py-20">
        <Reveal><ExpHead id="svc-h" heading="Services that fit" /></Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={i * 0.05}>
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-pine/10 bg-white transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgb(31_58_46/0.45)]">
                  <div className="relative aspect-[16/10]">
                    <Image src={expServiceImage[s.slug].src} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <span>
                      <span className="block font-serif text-xl text-pine">{s.title}</span>
                      <span className="mt-2 block text-sm font-light text-ink-soft">{s.summary}</span>
                    </span>
                    <span aria-hidden="true" className="text-copper-deep transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="Other properties we work with" className="border-t border-pine/10 py-12">
        <ul className="flex flex-wrap gap-3">
          {others.map((a) => (
            <li key={a.slug}>
              <Link href={`/for/${a.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-pine/15 bg-white px-5 text-sm text-pine transition-colors hover:border-pine/35">
                {a.title} <span aria-hidden="true" className="text-copper-deep">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <CloseCta tone="exp" href="/partner" label={expHome.primary} heading={expHome.close.heading} body={expHome.close.body} />
    </ExpShell>
  );
}
