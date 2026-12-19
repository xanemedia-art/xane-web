import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";
import FlowDiagram from "@/components/media/FlowDiagram";
import { Cards, CloseCta, Section } from "@/components/copy/Blocks";
import { mediaHome, mediaPages, mediaProcess } from "@/content/copy/media-pages";

const c = mediaPages.process;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/process" } };

export default function Page() {
  return (
    <MediaShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub} aside={<div className="glass rounded-[2rem] p-5 sm:p-7"><FlowDiagram /></div>}>
      <Section tone="media" heading={mediaProcess.heading}>
        <Cards tone="media" items={mediaProcess.items} numbered />
      </Section>
      {c.sections?.map((s) => (
        <Section key={s.heading} tone="media" heading={s.heading} body={s.body}>
          {s.items && <Cards tone="media" items={s.items} />}
        </Section>
      ))}
      <CloseCta tone="media" href="/quote" label={mediaHome.primary} heading={mediaHome.close.heading} body={mediaHome.close.body} />
    </MediaShell>
  );
}
