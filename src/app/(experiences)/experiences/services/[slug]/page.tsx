import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExpShell from "@/components/experiences/ExpShell";
import { experiencesServices, find } from "@/content/sitemap";

export function generateStaticParams() {
  return experiencesServices.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = find(experiencesServices, slug);
  return e ? { title: e.title, description: e.summary } : {};
}

export default async function Page({ params }: PageProps<"/experiences/services/[slug]">) {
  const { slug } = await params;
  const e = find(experiencesServices, slug);
  if (!e) notFound();
  return (
    <ExpShell eyebrow='Service' title={e.title} intro={e.summary}>
      <p className="opacity-70">Full page content arrives in Phase 2 (copy) and Phase 3 (design).</p>
    </ExpShell>
  );
}
