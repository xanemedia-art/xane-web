"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ServiceScreen } from "@/components/media/Screens";
import { groupMeta } from "@/content/media-groups";
import type { Entry } from "@/content/sitemap";

/**
 * Capability ledger grouped by Build / Systems / Grow / Brand.
 * Hovering or focusing a discipline switches the screen beside it (Motion).
 * Clean typography (zero gratuitous eyebrow labels or section numbers).
 */
export default function ServicePeekList({ groups }: { groups: { label: string; items: Entry[] }[] }) {
  const [active, setActive] = useState(groups[0].label);
  const still = useReducedMotion();

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
      <div className="divide-y divide-line border-y border-line">
        {groups.map((g) => {
          const on = g.label === active;
          return (
            <div
              key={g.label}
              onMouseEnter={() => setActive(g.label)}
              onFocus={() => setActive(g.label)}
              className={`py-7 transition-colors duration-200 ${on ? "bg-white/[0.015]" : ""}`}
            >
              <div className="flex items-baseline justify-between gap-6">
                <h3
                  className={`font-display text-2xl font-semibold tracking-[-0.02em] transition-colors sm:text-3xl ${
                    on ? "text-paper" : "text-paper/70"
                  }`}
                >
                  {g.label}
                </h3>
                <p className="hidden max-w-xs text-right text-sm leading-relaxed text-steel sm:block">
                  {groupMeta[g.label].line}
                </p>
              </div>

              <ul className="mt-5 grid gap-1.5 sm:grid-cols-2">
                {g.items.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="group/item flex min-h-11 items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2 text-sm text-paper/88 transition-[background-color,border-color,color] duration-150 hover:border-line-strong hover:bg-white/[0.045] hover:text-white"
                    >
                      <span className="truncate font-medium">{s.title}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-steel transition-[transform,color] duration-150 group-hover/item:translate-x-[3px] group-hover/item:text-signal"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 lg:hidden">
                <ServiceScreen kind={groupMeta[g.label].screen} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative hidden lg:block">
        <div className="sticky top-28 grid min-h-[34rem] items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: still ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: still ? 0 : -8, transition: { duration: 0.12 } }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <ServiceScreen kind={groupMeta[active].screen} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
