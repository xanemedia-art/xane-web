import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExpShell from "@/components/experiences/ExpShell";
import { ServiceBody } from "@/components/copy/Blocks";
import { experiencesServices, find } from "@/content/sitemap";
import { expServiceCopy, expHome } from "@/content/copy/experiences";

export function generateStaticParams() {
  return experiencesServices.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = expServiceCopy[slug];
  return c ? { title: { absolute: c.metaTitle }, description: c.metaDescription, alternates: { canonical: `/services/${slug}` } } : {};
}

export default async function Page({ params }: PageProps<"/experiences/services/[slug]">) {
  const { slug } = await params;
  const c = expServiceCopy[slug];
  if (!c) notFound();
  const related = c.related.map((r) => find(experiencesServices, r)).filter((e) => e !== undefined);
  return (
    <ExpShell eyebrow="Service" title={c.h1} intro={c.sub}>
      <ServiceBody tone="exp" c={c} related={related} base="/services" cta={{ href: "/partner", label: "Request a free call", heading: expHome.close.heading, body: expHome.close.body }} />
    </ExpShell>
  );
}
