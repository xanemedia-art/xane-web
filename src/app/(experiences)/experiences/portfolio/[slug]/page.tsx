import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExpShell from "@/components/experiences/ExpShell";
import { portfolio, find } from "@/content/sitemap";

export function generateStaticParams() {
  return portfolio.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = find(portfolio, slug);
  return e ? { title: e.title, description: e.summary } : {};
}

export default async function Page({ params }: PageProps<"/experiences/portfolio/[slug]">) {
  const { slug } = await params;
  const e = find(portfolio, slug);
  if (!e) notFound();
  return (
    <ExpShell eyebrow='Portfolio' title={e.title} intro={e.summary}>
      <p className="opacity-70">Full page content arrives in Phase 2 (copy) and Phase 3 (design).</p>
    </ExpShell>
  );
}
