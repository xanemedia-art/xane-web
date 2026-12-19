import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MediaShell from "@/components/media/MediaShell";
import { ServiceBody } from "@/components/copy/Blocks";
import { mediaServices, find } from "@/content/sitemap";
import { mediaServiceCopy } from "@/content/copy/media-services";
import { mediaHome } from "@/content/copy/media-pages";

export function generateStaticParams() {
  return mediaServices.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = mediaServiceCopy[slug];
  return c ? { title: { absolute: c.metaTitle }, description: c.metaDescription, alternates: { canonical: `/services/${slug}` } } : {};
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const c = mediaServiceCopy[slug];
  if (!c) notFound();
  const related = c.related.map((r) => find(mediaServices, r)).filter((e) => e !== undefined);
  return (
    <MediaShell eyebrow="Service" title={c.h1} intro={c.sub}>
      <ServiceBody tone="media" c={c} related={related} base="/services" cta={{ href: "/quote", label: "Get a custom quote", heading: mediaHome.close.heading, body: mediaHome.close.body }} />
    </MediaShell>
  );
}
