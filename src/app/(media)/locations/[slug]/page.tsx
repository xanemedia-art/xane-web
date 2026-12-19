import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MediaShell from "@/components/media/MediaShell";
import { CloseCta, Related, Section } from "@/components/copy/Blocks";
import { mediaServices, find } from "@/content/sitemap";
import { mediaLocationCopy, mediaHome } from "@/content/copy/media-pages";

export function generateStaticParams() {
  return Object.keys(mediaLocationCopy).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = mediaLocationCopy[slug];
  return c ? { title: c.h1, description: c.metaDescription, alternates: { canonical: `/locations/${slug}` } } : {};
}

export default async function Page({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params;
  const c = mediaLocationCopy[slug];
  if (!c) notFound();
  return (
    <MediaShell eyebrow='Location' title={c.h1} intro={c.sub}>
      <Section tone="media" heading="Working in this area" body={c.body} />
      <Section tone="media" heading="Popular services here">
        <Related tone="media" items={["web-development", "crm-development", "seo-google-business-profile"].map((s) => find(mediaServices, s)).filter((e) => e !== undefined)} base="/services" />
      </Section>
      <CloseCta tone="media" {...{ href: "/quote", label: "Get a custom quote", heading: mediaHome.close.heading, body: mediaHome.close.body }} />
    </MediaShell>
  );
}
