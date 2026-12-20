import ExpShell from "./ExpShell";
import { legalUpdated, type LegalDoc } from "@/content/copy/legal";

/** Legal page body for Xane Experiences: a contents list beside a readable column. */
export default function ExpLegal({ doc }: { doc: LegalDoc }) {
  const id = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return (
    <ExpShell eyebrow="Legal" title={doc.title} intro={doc.intro}>
      <div className="grid gap-12 border-t border-pine/10 pt-14 lg:grid-cols-[16rem_1fr]">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[0.68rem] uppercase tracking-[0.28em] text-copper-deep">Updated {legalUpdated}</p>
          <ol className="mt-5 hidden gap-1 border-l border-pine/10 lg:grid">
            {doc.sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${id(s.heading)}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm font-light text-ink-soft transition-colors hover:border-copper hover:text-pine">
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="max-w-[68ch]">
          {doc.sections.map((s, i) => (
            <section key={s.heading} id={id(s.heading)} className={`scroll-mt-28 ${i ? "mt-12" : ""}`}>
              <h2 className="font-serif text-2xl text-pine sm:text-3xl">{s.heading}</h2>
              <p className="mt-4 text-lg font-light leading-relaxed text-ink-soft">{s.body}</p>
            </section>
          ))}
        </article>
      </div>
    </ExpShell>
  );
}
