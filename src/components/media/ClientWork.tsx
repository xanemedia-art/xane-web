import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TiltCard from "@/components/TiltCard";
import { portfolio } from "@/content/sitemap";

/**
 * Xane Media's client order: the three with full-size photographs lead, the three
 * with small source files (360-640px wide) stay small so they never look soft.
 */
const pick = (slug: string) => portfolio.find((p) => p.slug === slug)!;
const lead = pick("kriday-villa");
const pair = [pick("fyra-group"), pick("himalayan-kothi")];
const small = ["kailasha", "the-aangan", "iat-himalaya"].map(pick);

const arrow =
  "size-5 shrink-0 text-paper/70 transition-[transform,color] duration-150 group-hover:translate-x-[3px] group-hover:text-signal";
const zoom =
  "object-cover transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.02]";

export default function ClientWork({ as: Title = "h3", eager = false }: { as?: "h2" | "h3"; eager?: boolean }) {
  return (
    <div className="grid gap-5">
      <Link
        href={`/work/${lead.slug}`}
        className="group relative block overflow-hidden rounded-2xl border border-line bg-graphite"
      >
        <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2/1]">
          <Image
            src={lead.image}
            alt={`${lead.title}, ${lead.location}`}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 1280px) 1232px, 100vw"
            className={zoom}
          />
          <div className="absolute inset-0 hidden bg-gradient-to-t from-void/90 via-void/25 to-transparent sm:block" />
        </div>
        <div className="flex items-end justify-between gap-6 p-5 sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-9">
          <div>
            <Title className="font-display text-2xl font-semibold tracking-[-0.025em] text-paper sm:text-4xl">
              {lead.title}
            </Title>
            <p className="mt-1.5 text-sm text-paper/80 sm:text-base">
              {lead.summary} {lead.location}.
            </p>
          </div>
          <ArrowUpRight aria-hidden="true" className={arrow} />
        </div>
      </Link>

      <ul className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        {pair.map((p) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} className="block h-full rounded-2xl">
              <TiltCard className="h-full">
                <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-[26rem]">
                  <Image
                    src={p.image}
                    alt={`${p.title}, ${p.location}`}
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className={zoom}
                  />
                </div>
                <div className="flex items-end justify-between gap-5 p-5 sm:p-6">
                  <div>
                    <Title className="font-display text-xl font-semibold tracking-[-0.02em] text-paper sm:text-2xl">
                      {p.title}
                    </Title>
                    <p className="mt-1.5 text-sm leading-relaxed text-steel">
                      {p.summary} {p.location}.
                    </p>
                  </div>
                  <ArrowUpRight aria-hidden="true" className={arrow} />
                </div>
              </TiltCard>
            </Link>
          </li>
        ))}
      </ul>

      <ul className="mt-3 divide-y divide-line border-y border-line lg:grid lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {small.map((p) => (
          <li key={p.slug} className="lg:px-6 lg:first:pl-0 lg:last:pr-0">
            <Link href={`/work/${p.slug}`} className="group flex items-center gap-4 py-5">
              <Image
                src={p.image}
                alt=""
                width={96}
                height={112}
                className="h-28 w-24 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <Title className="font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-paper">
                  {p.title}
                </Title>
                <p className="mt-1 text-sm leading-relaxed text-steel">{p.summary}</p>
              </div>
              <ArrowUpRight aria-hidden="true" className={arrow} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
