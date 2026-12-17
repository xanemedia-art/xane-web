import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MediaShell from "@/components/media/MediaShell";
import { mediaLocations, find } from "@/content/sitemap";

export function generateStaticParams() {
  return mediaLocations.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = find(mediaLocations, slug);
  return e ? { title: e.title, description: e.summary } : {};
}

export default async function Page({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params;
  const e = find(mediaLocations, slug);
  if (!e) notFound();
  return (
    <MediaShell eyebrow='Location' title={e.title} intro={e.summary}>
      <p className="opacity-70">Full page content arrives in Phase 2 (copy) and Phase 3 (design).</p>
    </MediaShell>
  );
}
