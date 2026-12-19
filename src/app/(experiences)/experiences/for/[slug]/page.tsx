import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExpShell from "@/components/experiences/ExpShell";
import { Cards, CloseCta, Related, Section } from "@/components/copy/Blocks";
import { experiencesServices, find } from "@/content/sitemap";
import { expAudienceCopy, expHome } from "@/content/copy/experiences";

export function generateStaticParams() {
  return Object.keys(expAudienceCopy).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/for/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = expAudienceCopy[slug];
  return c ? { title: c.h1, description: c.metaDescription, alternates: { canonical: `/for/${slug}` } } : {};
}

export default async function Page({ params }: PageProps<"/experiences/for/[slug]">) {
  const { slug } = await params;
  const c = expAudienceCopy[slug];
  if (!c) notFound();
  return (
    <ExpShell eyebrow="Who we work with" title={c.h1} intro={c.sub}>
      <Section tone="exp" heading="What these properties need">
        <Cards tone="exp" items={c.needs} />
      </Section>
      <Section tone="exp" heading="Services that fit">
        <Related tone="exp" items={c.services.map((s) => find(experiencesServices, s)).filter((e) => e !== undefined)} base="/services" />
      </Section>
      <CloseCta tone="exp" {...{ href: "/partner", label: "Request a free call", heading: expHome.close.heading, body: expHome.close.body }} />
    </ExpShell>
  );
}
