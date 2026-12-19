import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";
import RowList from "@/components/media/RowList";
import { CloseCta } from "@/components/copy/Blocks";
import { mediaIndustries } from "@/content/sitemap";
import { mediaHome, mediaPages } from "@/content/copy/media-pages";

const c = mediaPages.industries;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/industries" } };

export default function Page() {
  return (
    <MediaShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <RowList items={mediaIndustries} base="/industries" />
      <CloseCta tone="media" href="/quote" label={mediaHome.primary} heading={mediaHome.close.heading} body={mediaHome.close.body} />
    </MediaShell>
  );
}
