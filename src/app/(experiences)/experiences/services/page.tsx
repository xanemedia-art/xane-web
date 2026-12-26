import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ExpShell from "@/components/experiences/ExpShell";
import Reveal from "@/components/experiences/ExpReveal";
import { CloseCta } from "@/components/experiences/ExpBlocks";
import { experiencesServiceGroups, experiencesServices, grouped } from "@/content/sitemap";
import { expHome, expPages } from "@/content/copy/experiences";
import { expServiceImage } from "@/content/exp-visuals";

const c = expPages.services;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/services" } };

export default function Page() {
  const groups = grouped(experiencesServices, experiencesServiceGroups);
  return (
    <ExpShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      {groups.map((g) => (
        <section key={g.label} aria-labelledby={`${g.label}-h`} className="border-t border-pine/10 py-16 sm:py-20">
          <h2 id={`${g.label}-h`} className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-light text-pine">{g.label === "Run" ? "Run the property" : "Grow the bookings"}</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {g.items.map((s, i) => (
              <li key={s.slug}>
                <Reveal delay={(i % 2) * 0.06}>
                  <Link href={`/services/${s.slug}`} className="group grid overflow-hidden rounded-[2rem] border border-pine/10 bg-white transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_56px_-30px_rgb(31_58_46/0.5)] sm:grid-cols-[0.9fr_1.1fr]">
                    <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto">
                      <Image src={expServiceImage[s.slug].src} alt={expServiceImage[s.slug].alt} fill sizes="(min-width: 640px) 22vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]" />
                    </div>
                    <div className="flex flex-col justify-between gap-6 p-7">
                      <span>
                        <span className="block font-serif text-2xl text-pine">{s.title}</span>
                        <span className="mt-2 block font-light text-ink-soft">{s.summary}</span>
                      </span>
                      <span aria-hidden="true" className="text-copper-deep transition-transform group-hover:translate-x-1">→</span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <CloseCta tone="exp" href="/partner" label={expHome.primary} heading={expHome.close.heading} body={expHome.close.body} />
    </ExpShell>
  );
}
