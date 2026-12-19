import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import MediaShell from "@/components/media/MediaShell";
import Reveal from "@/components/Reveal";
import { CloseCta } from "@/components/copy/Blocks";
import { portfolio } from "@/content/sitemap";
import { expPortfolioCopy } from "@/content/copy/experiences";
import { mediaHome } from "@/content/copy/media-pages";
import { site } from "@/lib/site";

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
  const i = portfolio.findIndex((p) => p.slug === slug);
  const e = portfolio[i];
  const c = expPortfolioCopy[slug];
  if (!e || !c) notFound();
  const next = portfolio[(i + 1) % portfolio.length];
  const links = [
    e.website && { label: "Website", href: e.website },
    e.instagram && { label: "Instagram", href: e.instagram },
  ].filter((l): l is { label: string; href: string } => Boolean(l));

  return (
    <MediaShell
      eyebrow="Work"
      crumbHref="/work"
      title={e.title}
      intro={c.intro}
      aside={
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line">
          <Image src={e.image} alt={e.title} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
      }
    >
      <section className="grid gap-12 border-t border-line py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="font-display text-2xl font-semibold">About the property</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            <div className="flex justify-between gap-6 py-4"><dt className="text-steel">Location</dt><dd className="text-right">{e.location}</dd></div>
            {c.facts.slice(1).map((f) => (
              <div key={f} className="py-4"><dd>{f}</dd></div>
            ))}
          </dl>
          {links.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-4 text-sm hover:border-paper/40">
                    {l.label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-8 text-sm text-steel">
            Hospitality work is run by our sister company,{" "}
            <a href={`${site.experiencesUrl}/portfolio/${e.slug}`} className="text-signal underline-offset-4 hover:underline">Xane Experiences</a>.
          </p>
        </div>
        {e.gallery.length > 1 && (
          <ul className={`grid gap-4 ${e.gallery.length > 2 ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2"}`}>
            {e.gallery.slice(1).map((src, n) => (
              <li key={src} className={e.gallery.length === 4 && n === 0 ? "col-span-2" : ""}>
                <Reveal delay={n * 0.06}>
                  <div className={`relative overflow-hidden rounded-3xl border border-line ${e.gallery.length === 4 && n === 0 ? "aspect-[16/9]" : "aspect-[4/5]"}`}>
                    <Image src={src} alt={`${e.title}, photo ${n + 2}`} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Link href={`/work/${next.slug}`} className="group flex items-center justify-between gap-6 border-y border-line py-8">
        <span>
          <span className="block text-sm text-steel">Next client</span>
          <span className="mt-1 block font-display text-2xl font-semibold transition-colors group-hover:text-signal">{next.title}</span>
        </span>
        <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full border border-line transition-[background-color,transform] group-hover:translate-x-1 group-hover:bg-signal">→</span>
      </Link>

      <CloseCta tone="media" href="/quote" label={mediaHome.primary} heading={mediaHome.close.heading} body={mediaHome.close.body} />
    </MediaShell>
  );
}
