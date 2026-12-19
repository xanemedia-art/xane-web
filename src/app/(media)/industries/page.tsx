import type { Metadata } from "next";
import MediaShell, { LinkGrid } from "@/components/media/MediaShell";
import { Cards, CloseCta, Faqs, Section } from "@/components/copy/Blocks";
import { mediaPages, mediaHome, mediaFaqs, mediaProcess } from "@/content/copy/media-pages";
import { mediaIndustries } from "@/content/sitemap";
const c = mediaPages['industries'];
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/industries" } };

export default function Page() {
  void mediaFaqs; void mediaProcess; void Cards; void Faqs; void LinkGrid;
  return (
    <MediaShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <LinkGrid items={mediaIndustries} base="/industries" />
      {c.sections?.map((s) => (
        <Section key={s.heading} tone="media" heading={s.heading} body={s.body}>
          {s.items && <Cards tone="media" items={s.items} />}
        </Section>
      ))}
      <CloseCta tone="media" {...{ href: "/quote", label: "Get a custom quote", heading: mediaHome.close.heading, body: mediaHome.close.body }} />
    </MediaShell>
  );
}
