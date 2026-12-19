import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MediaShell from "@/components/media/MediaShell";
import { Mock } from "@/components/media/Mocks";
import { Cards, CloseCta, Related, Section } from "@/components/copy/Blocks";
import { find, mediaIndustries, mediaServices } from "@/content/sitemap";
import { mediaHome, mediaIndustryCopy } from "@/content/copy/media-pages";
import { industryVisual } from "@/content/media-visuals";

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
  const v = industryVisual[slug];
  if (!c || !v) notFound();
  const others = mediaIndustries.filter((i) => i.slug !== slug);
  return (
    <MediaShell eyebrow="Industries" crumbHref="/industries" title={c.h1} intro={c.sub} aside={<Mock kind={v.mock} image={v.image} alt={v.alt} />}>
      <Section tone="media" heading="What these businesses need">
        <Cards tone="media" items={c.needs} />
      </Section>
      <Section tone="media" heading="Services that fit">
        <Related tone="media" items={c.services.map((s) => find(mediaServices, s)).filter((e) => e !== undefined)} base="/services" />
      </Section>
      <Section tone="media" heading="Other industries">
        <Related tone="media" items={others.slice(0, 3)} base="/industries" />
      </Section>
      <CloseCta tone="media" href="/quote" label={mediaHome.primary} heading={mediaHome.close.heading} body={mediaHome.close.body} />
    </MediaShell>
  );
}
