import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ExpShell from "@/components/experiences/ExpShell";
import Reveal from "@/components/experiences/ExpReveal";
import { CloseCta } from "@/components/experiences/ExpBlocks";
import { portfolio } from "@/content/sitemap";
import { expHome, expPages } from "@/content/copy/experiences";

const c = expPages.portfolio;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/portfolio" } };

export default function Page() {
  return (
    <ExpShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <ul className="grid gap-x-6 gap-y-14 pt-12 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.map((p, i) => (
          <li key={p.slug} className={i % 3 === 1 ? "lg:mt-14" : ""}>
            <Reveal delay={(i % 3) * 0.06}>
              <Link href={`/portfolio/${p.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-pine/10 bg-stone/25">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-[1.15s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.045]"
                  />
                </div>
                <p className="exp-kicker mt-5">{p.location}</p>
                <h2 className="mt-1.5 font-serif text-2xl font-normal text-pine transition-colors group-hover:text-copper-deep">
                  {p.title}
                </h2>
                <p className="mt-1.5 text-sm font-light leading-relaxed text-ink-soft">{p.summary}</p>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-20">
        <CloseCta tone="exp" href="/partner" label={expHome.primary} heading={expHome.close.heading} body={expHome.close.body} />
      </div>
    </ExpShell>
  );
}
