import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MediaShell from "@/components/media/MediaShell";
import { Cards, CloseCta, Related, Section } from "@/components/copy/Blocks";
import { mediaServices, find } from "@/content/sitemap";
import { mediaIndustryCopy, mediaHome } from "@/content/copy/media-pages";

export function generateStaticParams() {
  return Object.keys(mediaIndustryCopy).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = mediaIndustryCopy[slug];
  return c ? { title: c.h1, description: c.metaDescription, alternates: { canonical: `/industries/${slug}` } } : {};
}

export default async function Page({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const c = mediaIndustryCopy[slug];
  if (!c) notFound();
  return (
    <MediaShell eyebrow='Industry' title={c.h1} intro={c.sub}>
      <Section tone="media" heading="What these businesses need">
        <Cards tone="media" items={c.needs} />
      </Section>
      <Section tone="media" heading="Services that fit">
        <Related tone="media" items={c.services.map((s) => find(mediaServices, s)).filter((e) => e !== undefined)} base="/services" />
      </Section>
      <CloseCta tone="media" {...{ href: "/quote", label: "Get a custom quote", heading: mediaHome.close.heading, body: mediaHome.close.body }} />
    </MediaShell>
  );
}
