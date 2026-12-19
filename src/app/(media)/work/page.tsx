import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
      {/* Lead client, large */}
      <Reveal>
        <Link href={`/work/${first.slug}`} className="group grid overflow-hidden rounded-[2rem] border border-line bg-graphite/60 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
            <Image src={first.image} alt={first.title} fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-col justify-end gap-3 p-8 sm:p-10">
            <p className="text-sm text-steel">{first.location}</p>
            <h2 className="text-balance font-display text-3xl font-semibold sm:text-4xl">{first.title}</h2>
            <p className="text-steel">{first.summary}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-signal">See the property <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span></span>
          </div>
        </Link>
      </Reveal>

      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={(i % 3) * 0.06}>
              <Link href={`/work/${p.slug}`} className="block rounded-3xl">
                <TiltCard className="h-full">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <div className="relative p-6">
                    <p className="text-sm text-steel">{p.location}</p>
                    <h2 className="mt-1 font-display text-xl font-semibold">{p.title}</h2>
                    <p className="mt-2 text-sm text-steel">{p.summary}</p>
                  </div>
                </TiltCard>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>

      <p className="mt-12 max-w-2xl text-steel">
        These are hospitality clients we can show. We also build websites, CRMs and automation for shops, clinics, schools and businesses in Punjab and Utah.
      </p>
      <CloseCta tone="media" href="/quote" label={mediaHome.primary} heading={mediaHome.close.heading} body={mediaHome.close.body} />
    </MediaShell>
  );
}
