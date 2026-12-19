import type { Metadata } from "next";
import MediaShell, { LinkGrid } from "@/components/media/MediaShell";
import { Cards, Faqs, Section } from "@/components/copy/Blocks";
import { mediaPages, mediaFaqs, mediaProcess } from "@/content/copy/media-pages";

const c = mediaPages['thank-you'];
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/thank-you" } };

export default function Page() {
  void mediaFaqs; void mediaProcess; void Cards; void Faqs; void LinkGrid;
  return (
    <MediaShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>

      {c.sections?.map((s) => (
        <Section key={s.heading} tone="media" heading={s.heading} body={s.body}>
          {s.items && <Cards tone="media" items={s.items} />}
        </Section>
      ))}

    </MediaShell>
  );
}
