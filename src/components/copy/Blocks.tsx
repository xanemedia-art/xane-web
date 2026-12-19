import Link from "next/link";
import type { Item, QA, ServiceCopy } from "@/content/copy/types";
import type { Entry } from "@/content/sitemap";

/**
 * Plain, accessible layouts for page copy. Phase 3 replaces the styling; the
 * structure (headings, lists, FAQ) stays. `tone` picks each site's colours.
 */
type Tone = "media" | "exp";

const t = (tone: Tone) =>
  tone === "media"
    ? { h2: "font-display text-2xl font-semibold sm:text-3xl", muted: "text-steel", card: "glass rounded-3xl p-6", label: "font-mono text-xs uppercase tracking-[0.15em] text-signal", link: "text-signal hover:text-[#ff6b6b]" }
    : { h2: "font-serif text-3xl font-light text-pine sm:text-4xl", muted: "text-ink-soft font-light", card: "rounded-3xl border border-pine/10 bg-white p-6", label: "text-xs uppercase tracking-[0.3em] text-copper-deep", link: "text-copper-deep hover:text-pine" };

export function Section({ tone, heading, body, children }: { tone: Tone; heading: string; body?: string; children?: React.ReactNode }) {
  const s = t(tone);
  return (
    <section className="py-12">
      <h2 className={s.h2}>{heading}</h2>
      {body && <p className={`mt-4 max-w-2xl text-lg leading-relaxed ${s.muted}`}>{body}</p>}
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}

export function Cards({ tone, items, numbered = false }: { tone: Tone; items: Item[]; numbered?: boolean }) {
  const s = t(tone);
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
  const s = t(tone);
  return (
    <section className={`${s.card} mt-12 flex flex-wrap items-center justify-between gap-6 p-8`}>
      <div className="max-w-xl">
        <h2 className={s.h2}>{heading}</h2>
        <p className={`mt-3 ${s.muted}`}>{body}</p>
      </div>
      <Link
        href={href}
        className={
          tone === "media"
            ? "inline-flex min-h-12 items-center rounded-full bg-signal px-7 font-semibold text-white hover:bg-[#ff4a4a]"
            : "inline-flex min-h-12 items-center rounded-full bg-pine px-7 text-xs uppercase tracking-[0.2em] text-snow hover:bg-[#2a4d3d]"
        }
      >
        {label}
      </Link>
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
