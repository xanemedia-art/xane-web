import type { Metadata } from "next";
import MediaShell, { LinkGrid } from "@/components/media/MediaShell";
import { Cards, CloseCta, Faqs, Section } from "@/components/copy/Blocks";
import { mediaPages, mediaHome, mediaFaqs, mediaProcess } from "@/content/copy/media-pages";
import { site, waLink } from "@/lib/site";
const c = mediaPages['contact'];
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/contact" } };

export default function Page() {
  void mediaFaqs; void mediaProcess; void Cards; void Faqs; void LinkGrid;
  return (
    <MediaShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <ul className="grid gap-3 font-mono text-lg">
        <li><a href={waLink("Hi Xane Media, I'd like to talk about a project.")} className="hover:text-signal">WhatsApp · {site.phone}</a></li>
        <li><a href={site.phoneHref} className="hover:text-signal">Call · {site.phone}</a></li>
        <li><a href={`mailto:${site.email}`} className="hover:text-signal">Email · {site.email}</a></li>
        <li><a href={site.mapsUrl} className="hover:text-signal">{site.address.street}, {site.address.city}, {site.address.region} {site.address.postal} ↗</a></li>
      </ul>
      {c.sections?.map((s) => (
        <Section key={s.heading} tone="media" heading={s.heading} body={s.body}>
          {s.items && <Cards tone="media" items={s.items} />}
        </Section>
      ))}
      <CloseCta tone="media" {...{ href: "/quote", label: "Get a custom quote", heading: mediaHome.close.heading, body: mediaHome.close.body }} />
    </MediaShell>
  );
}
