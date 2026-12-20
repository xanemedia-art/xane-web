"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { groupMeta } from "@/content/media-groups";
import type { Entry } from "@/content/sitemap";

/**
 * Editorial numbered capability ledger grouped by Build / Systems / Grow / Brand.
 * Hovering or focusing a discipline swaps the sticky editorial photograph beside it.
 */
export default function ServicePeekList({ groups }: { groups: { label: string; items: Entry[] }[] }) {
  const [active, setActive] = useState(groups[0].label);
  const meta = groupMeta[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
      <div className="divide-y divide-line border-y border-line">
        {groups.map((g, gi) => {
          const on = g.label === active;
          return (
            <div
              key={g.label}
              onMouseEnter={() => setActive(g.label)}
              onFocus={() => setActive(g.label)}
              className={`group/row py-7 transition-colors duration-300 ${on ? "bg-white/[0.015]" : ""}`}
            >
              <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-2xl border border-line lg:hidden">
                <Image src={groupMeta[g.label].image} alt={groupMeta[g.label].alt} fill sizes="100vw" className="object-cover" />
              </div>

              <div className="flex items-baseline justify-between gap-6">
                <div className="flex items-baseline gap-4">
                  <span className={`font-mono text-xs tabular-nums transition-colors ${on ? "text-signal" : "text-steel/50"}`}>
                    0{gi + 1}
                  </span>
                  <h3 className={`font-display text-2xl font-semibold tracking-[-0.02em] transition-colors sm:text-3xl ${on ? "text-paper" : "text-paper/68"}`}>
                    {g.label}
                  </h3>
                </div>
                <p className="hidden max-w-xs text-right text-xs leading-relaxed text-steel sm:block">
                  {groupMeta[g.label].line}
                </p>
              </div>

              <ul className="mt-5 grid gap-1.5 sm:grid-cols-2 sm:pl-8">
                {g.items.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="group/item flex min-h-11 items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2 text-sm text-paper/85 transition-[background-color,border-color,color] duration-200 hover:border-line-strong hover:bg-white/[0.04] hover:text-white"
                    >
                      <span className="truncate font-medium">{s.title}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-steel transition-[transform,color] duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-signal"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="relative hidden lg:block">
        <div className="sticky top-28 overflow-hidden rounded-2xl border border-line bg-graphite">
          <div className="relative aspect-[3/4]">
            {groups.map((g) => (
              <Image
                key={g.label}
                src={groupMeta[g.label].image}
                alt={g.label === active ? groupMeta[g.label].alt : ""}
                fill
                sizes="38vw"
                className={`object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
                  g.label === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="eyebrow mb-2 text-[0.65rem] text-[#ff6b6b]">Discipline · 0{groups.findIndex((g) => g.label === active) + 1}</p>
              <p className="font-display text-2xl font-semibold tracking-[-0.02em] text-paper">{active}</p>
              <p className="mt-2 text-sm leading-relaxed text-steel">{meta.line}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
