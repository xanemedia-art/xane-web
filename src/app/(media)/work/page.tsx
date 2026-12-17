import type { Metadata } from "next";
import MediaShell, { LinkGrid } from "@/components/media/MediaShell";
import { portfolio } from "@/content/sitemap";
export const metadata: Metadata = { title: 'Work for 100+ clients.', description: 'Websites, CRMs, automation and production for businesses in India and the USA.' };

export default function Page() {
  return (
    <MediaShell eyebrow='Work' title='Work for 100+ clients.' intro='Websites, CRMs, automation and production for businesses in India and the USA.'>
      {<LinkGrid items={portfolio} base="/work" />}
    </MediaShell>
  );
}
