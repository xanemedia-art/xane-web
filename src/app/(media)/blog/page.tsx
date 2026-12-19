import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";
import { CloseCta } from "@/components/copy/Blocks";
import { mediaHome, mediaPages } from "@/content/copy/media-pages";
import { waLink } from "@/lib/site";

const c = mediaPages.blog;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/blog" } };

/** Empty state until the first articles are added from the admin panel (Phase 7). */
export default function Page() {
  return (
    <MediaShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <section className="border-t border-line py-16">
        <div className="glass max-w-2xl rounded-3xl p-8 sm:p-10">
          <h2 className="font-display text-2xl font-semibold">No articles published yet</h2>
          <p className="mt-3 leading-relaxed text-steel">
            Have a question about your website, Google profile or CRM? Ask it on WhatsApp and we may answer it here.
          </p>
          <a href={waLink("Hi Xane Media, I have a question for your blog:")} className="mt-6 inline-flex min-h-12 items-center rounded-full border border-line px-6 hover:border-paper/40">
            Ask on WhatsApp
          </a>
        </div>
      </section>
      <CloseCta tone="media" href="/quote" label={mediaHome.primary} heading={mediaHome.close.heading} body={mediaHome.close.body} />
    </MediaShell>
  );
}
