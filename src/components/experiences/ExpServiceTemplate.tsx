import Image from "next/image";
import Link from "next/link";
import ExpHeader from "@/components/experiences/ExpHeader";
import { ExpFooter } from "@/components/experiences/ExpShell";
import { ExpContainer, ExpGhost, ExpHead, ExpPrimary } from "@/components/experiences/ExpKit";
import Reveal from "@/components/experiences/ExpReveal";
import { Cards, CloseCta } from "@/components/experiences/ExpBlocks";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { ServiceCopy } from "@/content/copy/types";
import type { Entry } from "@/content/sitemap";
import { expHome } from "@/content/copy/experiences";
import { expServiceImage } from "@/content/exp-visuals";
import { portfolio } from "@/content/sitemap";
import { site } from "@/lib/site";
import { areaServedSchema } from "@/lib/seo";

/**
 * One layout for the 8 Experiences services. Photographs of real client
 * properties carry the page (Taste: place/hospitality); no UI mocks here.
 */
export default function ExpServiceTemplate({ slug, group, c, related }: { slug: string; group: string; c: ServiceCopy; related: Entry[] }) {
  const img = expServiceImage[slug];
  const strip = portfolio.filter((p) => p.image !== img.src).slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: c.h1,
        description: c.metaDescription,
        areaServed: areaServedSchema,
        audience: { "@type": "BusinessAudience", name: "Hotel, resort and restaurant owners" },
        provider: { "@type": "ProfessionalService", name: "Xane Experiences", url: site.experiencesUrl, telephone: site.phone },
        url: `${site.experiencesUrl}/services/${slug}`,
      },
      { "@type": "FAQPage", mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.experiencesUrl}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${site.experiencesUrl}/services` },
          { "@type": "ListItem", position: 3, name: c.h1, item: `${site.experiencesUrl}/services/${slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ExpHeader />
      <main>
        {/* Hero: copy + the lead photograph */}
        <section className="pb-20 pt-14 sm:pt-20">
          <ExpContainer className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
            <div>
              <nav aria-label="Breadcrumb" className="rise mb-6 text-sm font-light text-ink-soft">
                <Link href="/services" className="hover:text-pine">Services</Link>
                <span aria-hidden="true" className="mx-2">/</span>
                <span className="text-pine">{group === "Run" ? "Run the property" : "Grow the bookings"}</span>
              </nav>
              <h1 className="rise text-balance font-serif text-[clamp(2.5rem,5.2vw,4.6rem)] font-light leading-[1.03] tracking-[-0.015em] text-pine" style={{ animationDelay: "0.05s" }}>{c.h1}</h1>
              <p className="rise mt-6 max-w-xl text-pretty text-lg font-light leading-relaxed text-ink-soft" style={{ animationDelay: "0.1s" }}>{c.sub}</p>
              <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.15s" }}>
                <ExpPrimary href={`/partner?service=${slug}`}>{expHome.primary}</ExpPrimary>
                <ExpGhost href="#questions">Read the questions</ExpGhost>
              </div>
            </div>
            <div className="rise relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[4/3] lg:aspect-[4/5]" style={{ animationDelay: "0.2s" }}>
              <Image src={img.src} alt={img.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </ExpContainer>
        </section>

        {/* Problem, over a photo strip */}
        <section className="border-t border-pine/10 bg-white/60 py-24">
          <ExpContainer className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal><ExpHead heading={c.problem.heading} body={c.problem.body} /></Reveal>
            <ul className="grid grid-cols-3 gap-3">
              {strip.map((p, i) => (
                <li key={p.slug} className={i === 1 ? "mt-10" : ""}>
                  <Reveal delay={i * 0.06}>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                      <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 18vw, 30vw" className="object-cover" />
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </ExpContainer>
        </section>

        <section className="py-24">
          <ExpContainer>
            <Reveal><ExpHead heading={c.includes.heading} /></Reveal>
            <div className="mt-12"><Cards tone="exp" items={c.includes.items} /></div>
          </ExpContainer>
        </section>

        <section className="border-t border-pine/10 bg-white/60 py-24">
          <ExpContainer>
            <Reveal><ExpHead heading={c.steps.heading} /></Reveal>
            <div className="mt-12"><Cards tone="exp" items={c.steps.items} numbered /></div>
          </ExpContainer>
        </section>

        <section id="questions" className="scroll-mt-24 py-24">
          <ExpContainer className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <ExpHead heading="Questions about this service" />
            <Accordion className="w-full">
              {c.faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-pine/10">
                  <AccordionTrigger className="min-h-14 text-left font-serif text-xl text-pine hover:no-underline">{f.q}</AccordionTrigger>
                  <AccordionContent className="max-w-2xl text-base font-light leading-relaxed text-ink-soft">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ExpContainer>
        </section>

        {related.length > 0 && (
          <section className="border-t border-pine/10 py-20">
            <ExpContainer>
              <h2 className="font-serif text-3xl font-light text-pine">Often paired with</h2>
              <ul className="mt-8 grid gap-5 sm:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/services/${r.slug}`} className="group block overflow-hidden rounded-3xl border border-pine/10 bg-white transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgb(31_58_46/0.45)]">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image src={expServiceImage[r.slug].src} alt="" fill sizes="(min-width: 640px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                      </div>
                      <div className="p-6">
                        <p className="font-serif text-xl text-pine">{r.title}</p>
                        <p className="mt-1 text-sm font-light text-ink-soft">{r.summary}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </ExpContainer>
          </section>
        )}

        <ExpContainer className="pb-24">
          <CloseCta tone="exp" href={`/partner?service=${slug}`} label={expHome.primary} heading={expHome.close.heading} body={expHome.close.body} />
        </ExpContainer>
      </main>
      <ExpFooter />
    </>
  );
}
