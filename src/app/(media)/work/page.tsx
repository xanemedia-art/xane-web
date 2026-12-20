import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import MediaShell from "@/components/media/MediaShell";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import { CloseCta } from "@/components/copy/Blocks";
import { portfolio } from "@/content/sitemap";
import { mediaHome, mediaPages } from "@/content/copy/media-pages";

const c = mediaPages.work;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/work" } };

export default function Page() {
  const [first, ...rest] = portfolio;
  return (
    <MediaShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      {/* Lead client, architectural split */}
      <Reveal>
        <Link
          href={`/work/${first.slug}`}
          className="group mt-8 grid overflow-hidden rounded-2xl border border-line-strong bg-graphite transition-colors hover:border-signal/40 lg:grid-cols-[1.35fr_1fr]"
        >
          <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
            <Image
              src={first.image}
              alt={first.title}
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
            />
            <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-void/65 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper backdrop-blur-md">
              Featured · 01
            </span>
          </div>
          <div className="flex flex-col justify-between gap-8 p-7 sm:p-10">
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-steel">{first.location}</p>
              <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-[-0.025em] text-paper sm:text-4xl">
                {first.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-steel sm:text-base">{first.summary}</p>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-signal">
              See the property
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </div>
        </Link>
      </Reveal>

      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={(i % 3) * 0.05}>
              <Link href={`/work/${p.slug}`} className="block rounded-2xl">
                <TiltCard className="h-full">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-void/65 px-2.5 py-1 font-mono text-[0.6rem] tabular-nums text-paper/85 backdrop-blur-md">
                      0{i + 2}
                    </span>
                  </div>
                  <div className="relative p-6">
                    <p className="font-mono text-[0.64rem] uppercase tracking-[0.15em] text-steel">{p.location}</p>
                    <h2 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.02em] text-paper">{p.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-steel">{p.summary}</p>
                  </div>
                </TiltCard>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>

      <p className="mt-12 max-w-2xl text-sm leading-relaxed text-steel sm:text-base">
        These are hospitality clients we can show. We also build websites, CRMs and automation for shops, clinics, schools and businesses in Punjab and Utah.
      </p>
      <CloseCta tone="media" href="/quote" label={mediaHome.primary} heading={mediaHome.close.heading} body={mediaHome.close.body} />
    </MediaShell>
  );
}
