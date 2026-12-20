import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExpServiceTemplate from "@/components/experiences/ExpServiceTemplate";
import { experiencesServiceGroups, experiencesServices, find } from "@/content/sitemap";
import { expServiceCopy } from "@/content/copy/experiences";

export function generateStaticParams() {
  return experiencesServices.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = expServiceCopy[slug];
  return c ? { title: { absolute: `${c.metaTitle} | Xane Experiences` }, description: c.metaDescription, alternates: { canonical: `/services/${slug}` } } : {};
}

export default async function Page({ params }: PageProps<"/experiences/services/[slug]">) {
  const { slug } = await params;
  const c = expServiceCopy[slug];
  const group = experiencesServiceGroups.find((g) => g.slugs.includes(slug))?.label;
  if (!c || !group) notFound();
  const related = c.related.map((r) => find(experiencesServices, r)).filter((e) => e !== undefined);
  return <ExpServiceTemplate slug={slug} group={group} c={c} related={related} />;
}
