import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MediaShell from "@/components/media/MediaShell";
import { mediaIndustries, find } from "@/content/sitemap";

export function generateStaticParams() {
  return mediaIndustries.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = find(mediaIndustries, slug);
  return e ? { title: e.title, description: e.summary } : {};
}

export default async function Page({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const e = find(mediaIndustries, slug);
  if (!e) notFound();
  return (
    <MediaShell eyebrow='Industry' title={e.title} intro={e.summary}>
      <p className="opacity-70">Full page content arrives in Phase 2 (copy) and Phase 3 (design).</p>
    </MediaShell>
  );
}
