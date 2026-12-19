"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { groupMeta } from "@/content/media-groups";
import type { Entry } from "@/content/sitemap";

/**
 * Services grouped by Build / Systems / Grow / Brand. Hovering or focusing a
 * group swaps the picture beside the list (the "peek"). On phones each group
 * shows its own picture above its list.
 */
export default function ServicePeekList({ groups }: { groups: { label: string; items: Entry[] }[] }) {
  const [active, setActive] = useState(groups[0].label);
  const meta = groupMeta[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
      <div className="divide-y divide-line border-y border-line">
        {groups.map((g) => {
          const on = g.label === active;
          return (
            <div
              key={g.label}
              onMouseEnter={() => setActive(g.label)}
              onFocus={() => setActive(g.label)}
              className="py-7"
            >
              <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-2xl lg:hidden">
                <Image src={groupMeta[g.label].image} alt={groupMeta[g.label].alt} fill sizes="100vw" className="object-cover" />
              </div>
              <div className="flex items-baseline justify-between gap-6">
                <h3 className={`font-display text-2xl font-semibold transition-colors sm:text-3xl ${on ? "text-paper" : "text-paper/55"}`}>{g.label}</h3>
                <p className="hidden max-w-xs text-right text-sm text-steel sm:block">{groupMeta[g.label].line}</p>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-4 text-sm text-paper/90 transition-[background-color,border-color,color] hover:border-signal/60 hover:bg-signal/10 hover:text-paper"
                    >
                      {s.title}
                      <ArrowUpRight aria-hidden="true" className="size-3.5 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="relative hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-3xl border border-line">
          {groups.map((g) => (
            <Image
              key={g.label}
              src={groupMeta[g.label].image}
              alt={g.label === active ? groupMeta[g.label].alt : ""}
              fill
              sizes="40vw"
              className={`object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${g.label === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/90 to-transparent p-6">
            <p className="font-display text-xl font-semibold">{active}</p>
            <p className="mt-1 text-sm text-steel">{meta.line}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
