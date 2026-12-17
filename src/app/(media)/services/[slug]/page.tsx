import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MediaShell from "@/components/media/MediaShell";
import { mediaServices, find } from "@/content/sitemap";

export function generateStaticParams() {
  return mediaServices.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = find(mediaServices, slug);
  return e ? { title: e.title, description: e.summary } : {};
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const e = find(mediaServices, slug);
  if (!e) notFound();
  return (
    <MediaShell eyebrow='Service' title={e.title} intro={e.summary}>
      <p className="opacity-70">Full page content arrives in Phase 2 (copy) and Phase 3 (design).</p>
    </MediaShell>
  );
}
