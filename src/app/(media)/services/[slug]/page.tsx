import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceTemplate from "@/components/media/ServiceTemplate";
import { find, mediaServiceGroups, mediaServices } from "@/content/sitemap";
import { mediaServiceCopy } from "@/content/copy/media-services";
import { mediaServiceKeywords } from "@/lib/seo";

export function generateStaticParams() {
  return mediaServices.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = mediaServiceCopy[slug];
  const fullTitle = c ? (c.metaTitle.includes("Xane") ? c.metaTitle : `${c.metaTitle} | Xane Media`) : "";
  return c
    ? {
        title: { absolute: fullTitle },
        description: c.metaDescription,
        keywords: mediaServiceKeywords[slug] ?? [],
        openGraph: {
          title: fullTitle,
          description: c.metaDescription,
          url: `/services/${slug}`,
          type: "website",
        },
        alternates: { canonical: `/services/${slug}` },
      }
    : {};
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const c = mediaServiceCopy[slug];
  const group = mediaServiceGroups.find((g) => g.slugs.includes(slug))?.label;
  if (!c || !group) notFound();
  const related = c.related.map((r) => find(mediaServices, r)).filter((e) => e !== undefined);
  return <ServiceTemplate slug={slug} group={group} c={c} related={related} />;
}
