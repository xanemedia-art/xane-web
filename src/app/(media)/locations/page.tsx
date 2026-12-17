import type { Metadata } from "next";
import MediaShell, { LinkGrid } from "@/components/media/MediaShell";
import { mediaLocations } from "@/content/sitemap";
export const metadata: Metadata = { title: 'Where we work.', description: 'From Kullu across Himachal, Punjab and Utah, USA.' };

export default function Page() {
  return (
    <MediaShell eyebrow='Locations' title='Where we work.' intro='From Kullu across Himachal, Punjab and Utah, USA.'>
      {<LinkGrid items={mediaLocations} base="/locations" />}
    </MediaShell>
  );
}
