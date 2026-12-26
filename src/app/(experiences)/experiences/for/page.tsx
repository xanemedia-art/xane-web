import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ExpShell from "@/components/experiences/ExpShell";
import Reveal from "@/components/experiences/ExpReveal";
import { CloseCta } from "@/components/experiences/ExpBlocks";
import { expHome, expPages } from "@/content/copy/experiences";
import { experiencesAudiences, portfolio } from "@/content/sitemap";
import { expAudienceVisual } from "@/content/exp-visuals";

const c = expPages.for;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/for" } };

export default function Page() {
  return (
    <ExpShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <ul className="grid gap-6 border-t border-pine/10 pt-16 md:grid-cols-2">
        {experiencesAudiences.map((a, i) => {
          const v = expAudienceVisual[a.slug];
          const names = v.examples.map((s) => portfolio.find((p) => p.slug === s)?.title).filter(Boolean);
          return (
            <li key={a.slug}>
              <Reveal delay={(i % 2) * 0.06}>
                <Link href={`/for/${a.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[16/11]">
                  <Image src={v.src} alt={v.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-7 text-snow sm:p-9">
                    <span>
                      <span className="block font-serif text-3xl sm:text-4xl">{a.title}</span>
                      <span className="mt-2 block font-light text-snow/80">{a.summary}</span>
                      {names.length > 0 && <span className="mt-3 block text-[0.68rem] uppercase tracking-[0.28em] text-snow/70">{names.join(" · ")}</span>}
                    </span>
                    <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full border border-snow/30 transition-[transform,background-color] group-hover:translate-x-1 group-hover:bg-snow/10">→</span>
                  </div>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <div className="mt-20">
        <CloseCta tone="exp" href="/partner" label={expHome.primary} heading={expHome.close.heading} body={expHome.close.body} />
      </div>
    </ExpShell>
  );
}
