import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";
import ClientWork from "@/components/media/ClientWork";
import { CloseCta } from "@/components/copy/Blocks";
import { mediaHome, mediaPages } from "@/content/copy/media-pages";

const c = mediaPages.work;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/work" } };

export default function Page() {
  return (
    <MediaShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <div className="mt-8">
        <ClientWork as="h2" eager />
      </div>

      <p className="mt-12 max-w-2xl text-sm leading-relaxed text-steel sm:text-base">
        These are hospitality clients we can show. We also build websites, CRMs and automation for shops, clinics, schools and businesses in Punjab and Utah.
      </p>
      <CloseCta tone="media" href="/quote" label={mediaHome.primary} heading={mediaHome.close.heading} body={mediaHome.close.body} />
    </MediaShell>
  );
}
