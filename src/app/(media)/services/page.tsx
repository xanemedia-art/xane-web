import type { Metadata } from "next";
import MediaShell, { LinkGrid } from "@/components/media/MediaShell";
import { mediaServices } from "@/content/sitemap";
export const metadata: Metadata = { title: 'Everything we build and run.', description: 'Fourteen services, one team. Pick one to see what it covers.' };

export default function Page() {
  return (
    <MediaShell eyebrow='Services' title='Everything we build and run.' intro='Fourteen services, one team. Pick one to see what it covers.'>
      {<LinkGrid items={mediaServices} base="/services" />}
    </MediaShell>
  );
}
