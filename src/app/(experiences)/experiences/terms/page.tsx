import type { Metadata } from "next";
import ExpShell from "@/components/experiences/ExpShell";
import { Section } from "@/components/copy/Blocks";
import { terms, legalUpdated } from "@/content/copy/legal";

export const metadata: Metadata = { title: terms.title, description: terms.intro };

export default function Page() {
  return (
    <ExpShell eyebrow={`Updated ${legalUpdated}`} title={terms.title} intro={terms.intro}>
      {terms.sections.map((s) => <Section key={s.heading} tone="exp" heading={s.heading} body={s.body} />)}
    </ExpShell>
  );
}
