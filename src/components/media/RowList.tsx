import Link from "next/link";
import Reveal from "@/components/Reveal";
import type { Entry } from "@/content/sitemap";

/** Big link rows: title, one line, arrow. Used by the industries and locations hubs. */
export default function RowList({ items, base }: { items: Entry[]; base: string }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((s, i) => (
        <li key={s.slug}>
          <Reveal delay={i * 0.04}>
            <Link href={`${base}/${s.slug}`} className="group flex items-center justify-between gap-6 py-8">
              <span>
                <span className="block font-display text-2xl font-semibold transition-colors group-hover:text-signal sm:text-3xl">{s.title}</span>
                <span className="mt-1.5 block text-steel">{s.summary}</span>
              </span>
              <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full border border-line transition-[background-color,border-color,transform] group-hover:translate-x-1 group-hover:border-signal group-hover:bg-signal">→</span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
