import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";
import { Section } from "@/components/copy/Blocks";
import { terms, legalUpdated } from "@/content/copy/legal";

export const metadata: Metadata = { title: terms.title, description: terms.intro };

export default function Page() {
  return (
    <MediaShell eyebrow={`Updated ${legalUpdated}`} title={terms.title} intro={terms.intro}>
      {terms.sections.map((s) => <Section key={s.heading} tone="media" heading={s.heading} body={s.body} />)}
    </MediaShell>
  );
}
