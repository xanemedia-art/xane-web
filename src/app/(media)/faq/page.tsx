import type { Metadata } from "next";
import Link from "next/link";
import MediaShell from "@/components/media/MediaShell";
import { CloseCta } from "@/components/copy/Blocks";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { mediaFaqs, mediaHome, mediaPages } from "@/content/copy/media-pages";
import { mediaServiceCopy } from "@/content/copy/media-services";
import { mediaServices } from "@/content/sitemap";

const c = mediaPages.faq;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/faq" } };

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mediaFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <MediaShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="grid gap-12 border-t border-line py-16 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <h2 className="font-display text-2xl font-semibold">General questions</h2>
          <p className="mt-3 text-steel">Every service page also answers questions about that service.</p>
          <ul className="mt-6 grid gap-1 text-sm">
            {mediaServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}#questions`} className="inline-flex min-h-9 items-center text-steel hover:text-paper">
                  {s.title} <span className="ml-2 tabular-nums text-steel/60">{mediaServiceCopy[s.slug]?.faqs.length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Accordion className="w-full">
          {mediaFaqs.map((f) => (
            <AccordionItem key={f.q} value={f.q} className="border-line">
              <AccordionTrigger className="min-h-14 text-left text-lg font-medium hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="max-w-2xl text-base leading-relaxed text-steel">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      <CloseCta tone="media" href="/quote" label={mediaHome.primary} heading={mediaHome.close.heading} body={mediaHome.close.body} />
    </MediaShell>
  );
}
