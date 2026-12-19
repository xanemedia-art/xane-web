import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";
import { Section } from "@/components/copy/Blocks";
import { refunds, legalUpdated } from "@/content/copy/legal";

export const metadata: Metadata = { title: refunds.title, description: refunds.intro };

export default function Page() {
  return (
    <MediaShell eyebrow={`Updated ${legalUpdated}`} title={refunds.title} intro={refunds.intro}>
      {refunds.sections.map((s) => <Section key={s.heading} tone="media" heading={s.heading} body={s.body} />)}
    </MediaShell>
  );
}
