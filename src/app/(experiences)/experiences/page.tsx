import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ExpShell, { ExpLinkGrid } from "@/components/experiences/ExpShell";
import { Cards, CloseCta, Faqs, Section } from "@/components/copy/Blocks";
import { experiencesServices, portfolio } from "@/content/sitemap";
import { expFaqs, expHome, expProcess } from "@/content/copy/experiences";

export const metadata: Metadata = {
  title: { absolute: expHome.metaTitle },
  description: expHome.metaDescription,
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <ExpShell eyebrow={expHome.eyebrow} title={expHome.h1} intro={expHome.sub}>
      <div className="flex flex-wrap gap-3">
        <Link href="/partner" className="inline-flex min-h-12 items-center rounded-full bg-pine px-7 text-xs uppercase tracking-[0.2em] text-snow hover:bg-[#2a4d3d]">
          {expHome.primary}
        </Link>
        <Link href="/portfolio" className="inline-flex min-h-12 items-center rounded-full border border-pine/20 px-7 text-xs uppercase tracking-[0.2em] text-pine hover:bg-pine/5">
          {expHome.secondary}
        </Link>
      </div>
      <Section tone="exp" heading={expHome.services.heading} body={expHome.services.body}>
        <ExpLinkGrid items={experiencesServices} base="/services" />
      </Section>
      <Section tone="exp" heading={expHome.portfolio.heading} body={expHome.portfolio.body}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((p) => (
            <li key={p.slug}>
              <Link href={`/portfolio/${p.slug}`} className="group block overflow-hidden rounded-3xl border border-pine/10 bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-copper-deep">{p.location}</p>
                  <p className="mt-2 font-serif text-2xl text-pine">{p.title}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="exp" heading={expHome.difference.heading} body={expHome.difference.body} />
      <Section tone="exp" heading={expHome.process.heading} body={expHome.process.body}>
        <Cards tone="exp" items={expProcess.items} numbered />
      </Section>
      <Section tone="exp" heading="Questions owners ask">
        <Faqs tone="exp" items={expFaqs} />
      </Section>
      <CloseCta tone="exp" href="/partner" label={expHome.primary} heading={expHome.close.heading} body={expHome.close.body} />
    </ExpShell>
  );
}
