import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import type { Entry } from "@/content/sitemap";

/** Editorial numbered link rows used by the industries and locations hubs. */
export default function RowList({ items, base }: { items: Entry[]; base: string }) {
  return (
    <ul className="mt-8 divide-y divide-line border-y border-line">
      {items.map((s, i) => (
        <li key={s.slug}>
          <Reveal delay={i * 0.04}>
            <Link href={`${base}/${s.slug}`} className="group flex items-center justify-between gap-6 py-7 transition-colors hover:bg-white/[0.015] sm:px-3">
              <span className="flex items-baseline gap-5">
                <span className="font-mono text-xs tabular-nums text-signal/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-display text-2xl font-semibold tracking-[-0.02em] text-paper transition-colors group-hover:text-white sm:text-3xl">
                    {s.title}
                  </span>
                  <span className="mt-1.5 block text-sm text-steel sm:text-base">{s.summary}</span>
                </span>
              </span>
              <span
                aria-hidden="true"
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-paper/80 transition-[background-color,border-color,color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-signal group-hover:bg-signal group-hover:text-white"
              >
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
