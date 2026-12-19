import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";
import { Section } from "@/components/copy/Blocks";
import { privacy, legalUpdated } from "@/content/copy/legal";

export const metadata: Metadata = { title: privacy.title, description: privacy.intro };

export default function Page() {
  return (
    <MediaShell eyebrow={`Updated ${legalUpdated}`} title={privacy.title} intro={privacy.intro}>
      {privacy.sections.map((s) => <Section key={s.heading} tone="media" heading={s.heading} body={s.body} />)}
    </MediaShell>
  );
}
