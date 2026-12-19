import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ExpShell from "@/components/experiences/ExpShell";
import { CloseCta, Section } from "@/components/copy/Blocks";
import { portfolio } from "@/content/sitemap";
import { expPortfolioCopy, expHome } from "@/content/copy/experiences";

export function generateStaticParams() {
  return portfolio.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = portfolio.find((p) => p.slug === slug);
  return e ? { title: e.title, description: expPortfolioCopy[slug]?.intro, alternates: { canonical: `/portfolio/${slug}` } } : {};
}

export default async function Page({ params }: PageProps<"/experiences/portfolio/[slug]">) {
  const { slug } = await params;
  const e = portfolio.find((p) => p.slug === slug);
  const c = expPortfolioCopy[slug];
  if (!e || !c) notFound();
  return (
    <ExpShell eyebrow={e.location} title={e.title} intro={c.intro}>
      <div className="relative aspect-[16/9] max-w-4xl overflow-hidden rounded-3xl">
        <Image src={e.image} alt={e.title} fill sizes="(min-width: 1024px) 896px, 100vw" className="object-cover" />
      </div>
      <Section tone="exp" heading="About the property">
        <ul className="grid gap-2 font-light text-ink-soft">{c.facts.map((f) => <li key={f}>{f}</li>)}</ul>
      </Section>
      <CloseCta tone="exp" {...{ href: "/partner", label: "Request a free call", heading: expHome.close.heading, body: expHome.close.body }} />
    </ExpShell>
  );
}
