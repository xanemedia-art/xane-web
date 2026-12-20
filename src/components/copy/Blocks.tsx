import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ToolBadge } from "@/components/BrandLogo";
import { PrimaryButton } from "@/components/media/Kit";
import type { Item, QA, ServiceCopy } from "@/content/copy/types";
import type { Entry } from "@/content/sitemap";

/**
 * Shared editorial layout blocks for inner pages of both brands.
 * Keeps copy structure untouched while upgrading rhythm, typography & contrast.
 */
type Tone = "media" | "exp";

const t = (tone: Tone) =>
  tone === "media"
    ? {
        h2: "text-balance font-display text-[clamp(1.85rem,3.6vw,2.85rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-paper",
        muted: "text-steel",
        card: "rounded-2xl border border-line bg-graphite p-6 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-panel",
        label: "font-mono text-[0.65rem] uppercase tracking-[0.18em] text-signal",
        link: "text-signal hover:text-[#ff6b6b]",
      }
    : {
        h2: "text-balance font-serif text-[clamp(2rem,4.1vw,3.3rem)] font-light leading-[1.06] tracking-[-0.02em] text-pine",
        muted: "text-ink-soft font-light",
        card: "rounded-xl border border-pine/10 bg-linen p-6 transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-0.5 hover:border-copper/40 hover:shadow-[0_20px_48px_-28px_rgb(23_43_34/0.35)]",
        label: "text-[0.65rem] font-medium uppercase tracking-[0.24em] text-copper-deep",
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
              <span className="mb-4 block font-serif text-4xl font-light italic text-copper">
                {String(n + 1).padStart(2, "0")}
              </span>
            )}
            <h3 className="font-serif text-2xl font-normal tracking-[-0.01em] text-pine">{i.title}</h3>
            <p className="mt-2.5 text-[0.95rem] font-light leading-relaxed text-ink-soft">{i.body}</p>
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
            <span className="mb-5 flex size-10 items-center justify-center rounded-full border border-signal/70 bg-void font-mono text-xs font-medium tabular-nums text-signal">
              0{n + 1}
            </span>
          )}
          <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-paper sm:text-xl">{i.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-steel sm:text-[0.95rem]">{i.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function Faqs({ tone, items }: { tone: Tone; items: QA[] }) {
  const s = t(tone);
  return (
    <div className={`divide-y ${tone === "media" ? "divide-line border-line" : "divide-pine/10 border-pine/10"} border-y`}>
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-base font-medium sm:text-lg">
            {f.q}
            <span
              aria-hidden="true"
              className={`text-2xl font-light transition-transform duration-300 group-open:rotate-45 ${
                tone === "media" ? "text-signal" : "text-copper-deep"
              }`}
            >
              +
            </span>
          </summary>
          <p className={`mt-3 max-w-2xl text-sm leading-relaxed sm:text-base ${s.muted}`}>{f.a}</p>
        </details>
      ))}
    </div>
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
              <span className={`block ${tone === "exp" ? "font-serif text-xl text-pine" : "font-display text-lg font-semibold text-paper"}`}>
                {e.title}
              </span>
              <span className={`mt-1.5 block text-sm ${s.muted}`}>{e.summary}</span>
            </div>
            <ArrowUpRight
              aria-hidden="true"
              className={`size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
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
        <div aria-hidden="true" className="arch-grid pointer-events-none absolute inset-0 opacity-40" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[22rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/15 blur-[130px]" />
        <div className="relative">
          <p className="eyebrow mb-4">Next step</p>
          <h2 className="mx-auto max-w-3xl text-balance font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold leading-[1.03] tracking-[-0.03em] text-paper">
            {heading}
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
      {/* Subtle topographic horizon contour lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 w-full opacity-[0.14]"
      >
        <path d="M0,260 C240,210 380,140 580,165 C790,190 960,90 1200,130 C1310,148 1380,120 1440,105" fill="none" stroke="#d8d1c6" strokeWidth="1" />
        <path d="M0,285 C260,245 410,185 620,205 C830,225 990,135 1230,170 C1330,184 1390,160 1440,150" fill="none" stroke="#b97536" strokeWidth="1" />
        <path d="M0,308 C290,275 450,235 670,248 C890,260 1060,185 1280,215 C1360,225 1405,212 1440,205" fill="none" stroke="#d8d1c6" strokeWidth="0.75" />
      </svg>
      <div className="relative">
        <p className="mb-4 text-[0.66rem] font-medium uppercase tracking-[0.26em] text-[#e09a56]">Begin a conversation</p>
        <h2 className="mx-auto max-w-3xl text-balance font-serif text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.04] tracking-[-0.02em]">
          {heading}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base font-light text-snow/75 sm:text-lg">{body}</p>
        <Link
          href={href}
          className="mt-10 inline-flex min-h-14 items-center gap-2 rounded-full bg-snow px-9 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-pine transition-colors hover:bg-white"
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
