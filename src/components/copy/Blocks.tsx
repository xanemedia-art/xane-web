import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ToolBadge } from "@/components/BrandLogo";
import { PrimaryButton, RedEnd } from "@/components/media/Kit";
import type { Item, QA, ServiceCopy } from "@/content/copy/types";
import type { Entry } from "@/content/sitemap";

/**
 * Shared editorial layout blocks for inner pages of both brands.
 * Uses strict semantic tokens (no raw hexes) and zero banned eyebrow labels.
 */
type Tone = "media" | "exp";

const t = (tone: Tone) =>
  tone === "media"
    ? {
        h2: "text-balance font-display text-[clamp(1.85rem,3.6vw,2.85rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-paper",
        muted: "text-steel",
        card: "t-lift rounded-2xl border border-line bg-graphite p-6 hover:border-line-strong hover:bg-panel",
        link: "text-signal hover:text-signal-soft",
      }
    : {
        h2: "text-balance font-serif text-[clamp(2.2rem,4.4vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.02em] text-pine",
        muted: "text-ink-soft font-light",
        card: "t-lift rounded-xl border border-pine/10 bg-linen p-6 hover:border-copper/40 hover:shadow-[0_18px_36px_-24px_rgb(23_43_34/0.35)]",
        link: "text-copper-deep hover:text-pine",
      };

export function Section({ tone, heading, body, children }: { tone: Tone; heading: string; body?: string; children?: React.ReactNode }) {
  const s = t(tone);
  return (
    <section className={tone === "media" ? "border-t border-line py-16 sm:py-20" : "border-t border-pine/10 py-16 sm:py-20"}>
      <h2 className={s.h2}>{heading}</h2>
      {body && <p className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${s.muted}`}>{body}</p>}
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}

export function Cards({ tone, items, numbered = false }: { tone: Tone; items: Item[]; numbered?: boolean }) {
  if (tone === "exp") {
    return (
      <ol className={`grid gap-x-10 gap-y-10 ${items.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
        {items.map((i, n) => (
          <li key={i.title} className="border-t border-pine/15 pt-6">
            {numbered && (
              <span className="mb-3 block font-serif text-4xl italic tabular-nums text-copper">
                {String(n + 1).padStart(2, "0")}
              </span>
            )}
            <h3 className="font-serif text-[1.65rem] font-normal leading-tight text-pine">{i.title}</h3>
            <p className="mt-2.5 text-[0.96rem] font-light leading-relaxed text-ink-soft">{i.body}</p>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ol className={`grid gap-x-10 gap-y-10 ${items.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
      {items.map((i, n) => (
        <li key={i.title} className="border-t border-line pt-6">
          {numbered && (
            <span className="mb-5 flex size-10 items-center justify-center rounded-full border border-signal/70 bg-void text-xs font-semibold tabular-nums text-signal">
              {n + 1}
            </span>
          )}
          <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-paper sm:text-xl">{i.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-steel sm:text-[0.96rem]">{i.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** Always-open scannable Q&A list (Taste motion.md: no hidden accordion answers). */
export function Faqs({ tone, items }: { tone: Tone; items: QA[] }) {
  const s = t(tone);
  return (
    <dl className={`divide-y ${tone === "media" ? "divide-line border-line" : "divide-pine/10 border-pine/10"} border-y`}>
      {items.map((f) => (
        <div key={f.q} className="grid gap-3 py-6 sm:grid-cols-[0.95fr_1.05fr] sm:gap-10">
          <dt className={`text-base font-medium sm:text-lg ${tone === "exp" ? "font-serif text-[1.35rem] font-normal text-pine" : "text-paper"}`}>
            {f.q}
          </dt>
          <dd className={`max-w-[62ch] text-sm leading-relaxed sm:text-[0.98rem] ${s.muted}`}>{f.a}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Related({ tone, items, base }: { tone: Tone; items: Entry[]; base: string }) {
  const s = t(tone);
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {items.map((e) => (
        <li key={e.slug}>
          <Link href={`${base}/${e.slug}`} className={`${s.card} group flex h-full flex-col justify-between gap-4`}>
            <div>
              <span className={`block ${tone === "exp" ? "font-serif text-2xl text-pine" : "font-display text-lg font-semibold text-paper"}`}>
                {e.title}
              </span>
              <span className={`mt-1.5 block text-sm ${s.muted}`}>{e.summary}</span>
            </div>
            <ArrowUpRight
              aria-hidden="true"
              className={`size-4 transition-transform duration-150 group-hover:translate-x-[3px] ${
                tone === "exp" ? "text-copper-deep" : "text-signal"
              }`}
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CloseCta({ tone, heading, body, href, label }: { tone: Tone; heading: string; body: string; href: string; label: string }) {
  if (tone === "media") {
    return (
      <section className="relative mt-8 overflow-hidden rounded-3xl border border-line-strong bg-graphite px-6 py-20 text-center sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_85%_at_50%_118%,rgb(255_49_49/0.34),transparent_72%)]" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-balance font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold leading-[1.03] tracking-[-0.03em] text-paper">
            <RedEnd>{heading}</RedEnd>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-steel sm:text-lg">{body}</p>
          <div className="mt-10 flex justify-center">
            <PrimaryButton href={href} large>{label}</PrimaryButton>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="relative mt-8 overflow-hidden rounded-2xl bg-night px-6 py-20 text-center text-snow sm:py-28">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-[0.14]"
      >
        <path d="M0,260 C240,210 380,140 580,165 C790,190 960,90 1200,130 C1310,148 1380,120 1440,105" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M0,285 C260,245 410,185 620,205 C830,225 990,135 1230,170 C1330,184 1390,160 1440,150" fill="none" stroke="var(--p-copper-500)" strokeWidth="1" />
      </svg>
      <div className="relative">
        <h2 className="mx-auto max-w-3xl text-balance font-serif text-[clamp(2.5rem,5.4vw,4.5rem)] font-normal leading-[1.03] tracking-[-0.02em]">
          {heading}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base font-light text-snow/78 sm:text-lg">{body}</p>
        <Link
          href={href}
          className="t-btn mt-10 inline-flex min-h-14 items-center gap-2 rounded-full bg-snow px-9 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-pine hover:bg-white"
        >
          {label}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

/** Full service page body: problem, includes, steps, tools, FAQs, related, close. */
export function ServiceBody({ tone, c, related, base, cta }: { tone: Tone; c: ServiceCopy; related: Entry[]; base: string; cta: { href: string; label: string; heading: string; body: string } }) {
  return (
    <>
      <Section tone={tone} heading={c.problem.heading} body={c.problem.body} />
      <Section tone={tone} heading={c.includes.heading}>
        <Cards tone={tone} items={c.includes.items} />
      </Section>
      <Section tone={tone} heading={c.steps.heading}>
        <Cards tone={tone} items={c.steps.items} numbered />
      </Section>
      {c.tools && (
        <Section tone={tone} heading="Tools we use">
          <ul className="flex flex-wrap gap-2.5">
            {c.tools.map((tool) => (
              <ToolBadge key={tool} label={tool} tone={tone} />
            ))}
          </ul>
        </Section>
      )}
      <Section tone={tone} heading="Questions">
        <Faqs tone={tone} items={c.faqs} />
      </Section>
      {related.length > 0 && (
        <Section tone={tone} heading="Related services">
          <Related tone={tone} items={related} base={base} />
        </Section>
      )}
      <CloseCta tone={tone} {...cta} />
    </>
  );
}
