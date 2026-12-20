import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ExpHeader from "@/components/experiences/ExpHeader";
import { ExpFooter } from "@/components/experiences/ExpShell";
import MountainHero from "@/components/experiences/MountainHero";
import { ExpContainer, ExpGhost, ExpHead } from "@/components/experiences/ExpKit";
import Reveal from "@/components/Reveal";
import { CloseCta, Cards } from "@/components/copy/Blocks";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { experiencesServiceGroups, experiencesServices, grouped, portfolio } from "@/content/sitemap";
import { expFaqs, expHome, expProcess } from "@/content/copy/experiences";
import { expGroupImage } from "@/content/exp-visuals";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: expHome.metaTitle },
  description: expHome.metaDescription,
  alternates: { canonical: "/" },
};

const ld = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Xane Experiences",
  url: "https://experiences.xanemedia.consulting",
  parentOrganization: { "@type": "Organization", name: site.name, url: site.url },
  telephone: site.phone,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postal, addressCountry: site.address.country },
  areaServed: ["Kullu", "Manali", "Parvati Valley", "Himachal Pradesh"],
};

export default function Page() {
  const groups = grouped(experiencesServices, experiencesServiceGroups);
  // Lead with the sharpest photograph (Kriday Villa, shot by the Xane crew); Instagram images stay small.
  const lead = portfolio.find((p) => p.slug === "kriday-villa") ?? portfolio[0];
  const others = portfolio.filter((p) => p.slug !== lead.slug);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ExpHeader />
      <main>
        <MountainHero>
          <h1 className="rise max-w-4xl text-balance font-serif text-[clamp(2.7rem,6.6vw,5.8rem)] font-light leading-[1.02] tracking-[-0.02em] text-pine">
            {expHome.h1}
          </h1>
          <p className="rise mx-auto mt-6 max-w-2xl text-pretty text-lg font-light leading-relaxed text-[#33493f] sm:text-xl" style={{ animationDelay: "0.1s" }}>
            {expHome.sub}
          </p>
        </MountainHero>

        {/* Properties: photographs lead */}
        <section aria-labelledby="props-h" className="py-24 sm:py-32">
          <ExpContainer>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Reveal><ExpHead id="props-h" heading={expHome.portfolio.heading} body={expHome.portfolio.body} /></Reveal>
              <ExpGhost href="/portfolio">{expHome.secondary}</ExpGhost>
            </div>
            <div className="mt-14 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
              <Reveal>
                <Link href={`/portfolio/${lead.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[16/11] lg:aspect-auto lg:h-full">
                  <Image src={lead.image} alt={lead.title} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/80 to-transparent p-7 text-snow">
                    <p className="text-[0.7rem] uppercase tracking-[0.3em] text-snow/80">{lead.location}</p>
                    <p className="mt-2 font-serif text-3xl">{lead.title}</p>
                  </div>
                </Link>
              </Reveal>
              <ul className="grid grid-cols-2 gap-5">
                {others.map((p, i) => (
                  <li key={p.slug} className={i === others.length - 1 && others.length % 2 ? "col-span-2" : ""}>
                    <Reveal delay={i * 0.05}>
                      <Link href={`/portfolio/${p.slug}`} className="group block">
                        <div className={`relative overflow-hidden rounded-3xl ${i === others.length - 1 && others.length % 2 ? "aspect-[16/8]" : "aspect-square"}`}>
                          <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]" />
                        </div>
                        <p className="mt-3 text-[0.68rem] uppercase tracking-[0.28em] text-copper-deep">{p.location}</p>
                        <p className="mt-1 font-serif text-xl text-pine">{p.title}</p>
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </ExpContainer>
        </section>

        {/* Services in two groups */}
        <section aria-labelledby="svc-h" className="border-t border-pine/10 bg-white/60 py-24 sm:py-32">
          <ExpContainer>
            <Reveal><ExpHead id="svc-h" heading={expHome.services.heading} body={expHome.services.body} /></Reveal>
            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              {groups.map((g, gi) => (
                <Reveal key={g.label} delay={gi * 0.08}>
                  <div className="overflow-hidden rounded-[2rem] border border-pine/10 bg-snow">
                    <div className="relative aspect-[16/8]">
                      <Image src={expGroupImage[g.label].src} alt={expGroupImage[g.label].alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-7 sm:p-9">
                      <h3 className="font-serif text-3xl font-light text-pine">{g.label === "Run" ? "Run the property" : "Grow the bookings"}</h3>
                      <ul className="mt-6 divide-y divide-pine/10 border-y border-pine/10">
                        {g.items.map((s) => (
                          <li key={s.slug}>
                            <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-4 py-4">
                              <span>
                                <span className="block text-lg text-pine transition-colors group-hover:text-copper-deep">{s.title}</span>
                                <span className="block text-sm font-light text-ink-soft">{s.summary}</span>
                              </span>
                              <span aria-hidden="true" className="text-copper-deep transition-transform group-hover:translate-x-1">→</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </ExpContainer>
        </section>

        {/* The difference */}
        <section aria-labelledby="diff-h" className="py-24 sm:py-32">
          <ExpContainer className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <ExpHead id="diff-h" heading={expHome.difference.heading} body={expHome.difference.body} />
              <a href={`${site.mediaUrl}/services/crm-development`} className="mt-8 inline-flex min-h-11 items-center gap-2 text-copper-deep underline-offset-4 hover:underline">
                See what the tech team builds <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image src="/images/clients/kriday-attic.jpg" alt="Attic room at Kriday Villa" fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
                </div>
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image src="/images/clients/kothi-glasshouse.jpg" alt="Glasshouse dinner at Himalayan Kothi" fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
                </div>
              </div>
            </Reveal>
          </ExpContainer>
        </section>

        {/* Process */}
        <section aria-labelledby="proc-h" className="border-t border-pine/10 bg-white/60 py-24 sm:py-32">
          <ExpContainer>
            <Reveal><ExpHead id="proc-h" heading={expHome.process.heading} body={expHome.process.body} /></Reveal>
            <div className="mt-14"><Cards tone="exp" items={expProcess.items} numbered /></div>
          </ExpContainer>
        </section>

        {/* Questions */}
        <section aria-labelledby="faq-h" className="py-24">
          <ExpContainer className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <ExpHead id="faq-h" heading="Questions owners ask" />
            <Accordion className="w-full">
              {expFaqs.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-pine/10">
                  <AccordionTrigger className="min-h-14 text-left font-serif text-xl text-pine hover:no-underline">{f.q}</AccordionTrigger>
                  <AccordionContent className="max-w-2xl text-base font-light leading-relaxed text-ink-soft">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ExpContainer>
        </section>

        <ExpContainer className="pb-24">
          <CloseCta tone="exp" href="/partner" label={expHome.primary} heading={expHome.close.heading} body={expHome.close.body} />
        </ExpContainer>
      </main>
      <ExpFooter />
    </>
  );
}
