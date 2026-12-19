import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";
import { refunds, legalUpdated } from "@/content/copy/legal";

export const metadata: Metadata = { title: refunds.title, description: refunds.intro, alternates: { canonical: "/refunds" } };

export default function Page() {
  return (
    <MediaShell eyebrow="Legal" title={refunds.title} intro={refunds.intro}>
      <article className="max-w-[70ch] border-t border-line pt-12">
        <p className="text-sm text-steel">Last updated {legalUpdated}</p>
        {refunds.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="font-display text-xl font-semibold">{s.heading}</h2>
            <p className="mt-3 leading-relaxed text-paper/85">{s.body}</p>
          </section>
        ))}
      </article>
    </MediaShell>
  );
}
