import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import MediaShell from "@/components/media/MediaShell";
import { CloseCta, Section } from "@/components/copy/Blocks";
import { portfolio } from "@/content/sitemap";
import { expPortfolioCopy } from "@/content/copy/experiences";
import { mediaHome } from "@/content/copy/media-pages";

export function generateStaticParams() {
  return portfolio.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = portfolio.find((p) => p.slug === slug);
  return e ? { title: e.title, description: expPortfolioCopy[slug]?.intro, alternates: { canonical: `/work/${slug}` } } : {};
}

export default async function Page({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const e = portfolio.find((p) => p.slug === slug);
  const c = expPortfolioCopy[slug];
  if (!e || !c) notFound();
  return (
    <MediaShell eyebrow={e.location} title={e.title} intro={c.intro}>
      <div className="relative aspect-[16/9] max-w-4xl overflow-hidden rounded-3xl">
        <Image src={e.image} alt={e.title} fill sizes="(min-width: 1024px) 896px, 100vw" className="object-cover" />
      </div>
      <Section tone="media" heading="About the property">
        <ul className="grid gap-2 text-steel">{c.facts.map((f) => <li key={f}>{f}</li>)}</ul>
      </Section>
      <CloseCta tone="media" {...{ href: "/quote", label: "Get a custom quote", heading: mediaHome.close.heading, body: mediaHome.close.body }} />
    </MediaShell>
  );
}
