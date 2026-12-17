import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExpShell from "@/components/experiences/ExpShell";
import { experiencesAudiences, find } from "@/content/sitemap";

export function generateStaticParams() {
  return experiencesAudiences.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/for/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = find(experiencesAudiences, slug);
  return e ? { title: e.title, description: e.summary } : {};
}

export default async function Page({ params }: PageProps<"/experiences/for/[slug]">) {
  const { slug } = await params;
  const e = find(experiencesAudiences, slug);
  if (!e) notFound();
  return (
    <ExpShell eyebrow='Who we work with' title={e.title} intro={e.summary}>
      <p className="opacity-70">Full page content arrives in Phase 2 (copy) and Phase 3 (design).</p>
    </ExpShell>
  );
}
