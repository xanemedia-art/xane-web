import type { Metadata } from "next";
import MediaShell, { LinkGrid } from "@/components/media/MediaShell";
import { mediaIndustries } from "@/content/sitemap";
export const metadata: Metadata = { title: 'Industries we work in.', description: 'The businesses we know best.' };

export default function Page() {
  return (
    <MediaShell eyebrow='Industries' title='Industries we work in.' intro='The businesses we know best.'>
      {<LinkGrid items={mediaIndustries} base="/industries" />}
    </MediaShell>
  );
}
