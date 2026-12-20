import Link from "next/link";
import { PrimaryButton } from "@/components/media/Kit";
import type { Item, QA, ServiceCopy } from "@/content/copy/types";
import type { Entry } from "@/content/sitemap";

/**
 * Plain, accessible layouts for page copy. Phase 3 replaces the styling; the
 * structure (headings, lists, FAQ) stays. `tone` picks each site's colours.
 */
type Tone = "media" | "exp";

const t = (tone: Tone) =>
  tone === "media"
    ? { h2: "text-balance font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.02em]", muted: "text-steel", card: "glass rounded-3xl p-6", label: "font-mono text-xs uppercase tracking-[0.15em] text-signal", link: "text-signal hover:text-[#ff6b6b]" }
    : { h2: "text-balance font-serif text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.08] text-pine", muted: "text-ink-soft font-light", card: "rounded-3xl border border-pine/10 bg-white p-6", label: "text-xs uppercase tracking-[0.3em] text-copper-deep", link: "text-copper-deep hover:text-pine" };

export function Section({ tone, heading, body, children }: { tone: Tone; heading: string; body?: string; children?: React.ReactNode }) {
  const s = t(tone);
  return (
    <section className={tone === "media" ? "border-t border-line py-16 sm:py-20" : "border-t border-pine/10 py-16 sm:py-20"}>
      <h2 className={s.h2}>{heading}</h2>
      {body && <p className={`mt-4 max-w-2xl text-lg leading-relaxed ${s.muted}`}>{body}</p>}
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}

export function Cards({ tone, items, numbered = false }: { tone: Tone; items: Item[]; numbered?: boolean }) {
  const s = t(tone);
  if (tone === "exp") {
    return (
      <ol className={`grid gap-x-12 gap-y-10 ${items.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
        {items.map((i, n) => (
          <li key={i.title} className="border-t border-pine/15 pt-6">
            {numbered && <span className="mb-4 block font-serif text-4xl font-light italic text-copper">{n + 1}</span>}
            <h3 className="font-serif text-2xl text-pine">{i.title}</h3>
            <p className="mt-2 font-light leading-relaxed text-ink-soft">{i.body}</p>
          </li>
        ))}
      </ol>
    );
  }
  if (tone === "media") {
    return (
      <ol className={`grid gap-x-12 gap-y-10 ${items.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
        {items.map((i, n) => (
          <li key={i.title} className="border-t border-line pt-6">
            {numbered && (
              <span className="mb-5 flex size-10 items-center justify-center rounded-full border border-signal/60 text-sm font-semibold tabular-nums text-signal">{n + 1}</span>
            )}
            <h3 className="font-display text-xl font-semibold">{i.title}</h3>
            <p className="mt-2 leading-relaxed text-steel">{i.body}</p>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((i, n) => (
        <li key={i.title} className={s.card}>
          {numbered && <p className={s.label}>{String(n + 1).padStart(2, "0")}</p>}
          <h3 className={`${numbered ? "mt-3 " : ""}text-lg font-semibold`}>{i.title}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${s.muted}`}>{i.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function Faqs({ tone, items }: { tone: Tone; items: QA[] }) {
  const s = t(tone);
  return (
    <div className={`divide-y ${tone === "media" ? "divide-line border-line" : "divide-pine/10 border-pine/10"} border-y`}>
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
            {f.q}
            <span aria-hidden="true" className={`text-2xl transition-transform duration-300 group-open:rotate-45 ${tone === "media" ? "text-signal" : "text-copper-deep"}`}>+</span>
          </summary>
          <p className={`mt-3 max-w-2xl leading-relaxed ${s.muted}`}>{f.a}</p>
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
          <Link href={`${base}/${e.slug}`} className={`${s.card} block h-full transition-transform hover:-translate-y-0.5`}>
            <span className="block text-lg font-semibold">{e.title}</span>
            <span className={`mt-1 block text-sm ${s.muted}`}>{e.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CloseCta({ tone, heading, body, href, label }: { tone: Tone; heading: string; body: string; href: string; label: string }) {
  if (tone === "media") {
    return (
      <section className="relative mt-8 overflow-hidden rounded-[2.5rem] border border-line bg-graphite/60 px-6 py-20 text-center sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-20 h-[24rem] w-[24rem] rounded-full bg-signal/20 blur-[120px]" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-balance font-display text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold leading-[1.05]">{heading}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-steel">{body}</p>
          <div className="mt-10 flex justify-center">
            <PrimaryButton href={href} large>{label}</PrimaryButton>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="relative mt-8 overflow-hidden rounded-[2.5rem] bg-pine px-6 py-20 text-center text-snow sm:py-24">
      <svg aria-hidden="true" viewBox="0 0 1440 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-20">
        <path d="M0,300 L0,190 L160,90 L280,170 L430,60 L560,160 L720,80 L880,180 L1020,70 L1180,170 L1320,110 L1440,160 L1440,300 Z" fill="#faf8f5" />
      </svg>
      <div className="relative">
        <h2 className="mx-auto max-w-3xl text-balance font-serif text-[clamp(2.2rem,4.8vw,3.8rem)] font-light leading-[1.05]">{heading}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg font-light text-snow/80">{body}</p>
        <Link href={href} className="mt-10 inline-flex min-h-16 items-center rounded-full bg-snow px-10 text-[0.8rem] uppercase tracking-[0.2em] text-pine transition-colors hover:bg-white">
          {label}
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
          <ul className="flex flex-wrap gap-2">
            {c.tools.map((tool) => (
              <li key={tool} className={`rounded-full px-4 py-2 text-sm ${tone === "media" ? "border border-line bg-white/[0.04]" : "border border-pine/15 bg-white"}`}>{tool}</li>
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
