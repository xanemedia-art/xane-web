import type { Metadata } from "next";
import MediaShell, { LinkGrid } from "@/components/media/MediaShell";
import { Cards, Faqs, Section } from "@/components/copy/Blocks";
import { mediaPages, mediaFaqs, mediaProcess } from "@/content/copy/media-pages";
import QuoteForm from "@/components/QuoteForm";
const c = mediaPages['quote'];
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/quote" } };

export default function Page() {
  void mediaFaqs; void mediaProcess; void Cards; void Faqs; void LinkGrid;
  return (
    <MediaShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <div className="glass max-w-3xl rounded-[2rem] p-6 sm:p-9"><QuoteForm /></div>
      {c.sections?.map((s) => (
        <Section key={s.heading} tone="media" heading={s.heading} body={s.body}>
          {s.items && <Cards tone="media" items={s.items} />}
        </Section>
      ))}

    </MediaShell>
  );
}
