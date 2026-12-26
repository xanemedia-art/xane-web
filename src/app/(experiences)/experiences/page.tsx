import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ExpHeader from "@/components/experiences/ExpHeader";
import { ExpFooter } from "@/components/experiences/ExpShell";
import MountainHero from "@/components/experiences/MountainHero";
import { ExpContainer, ExpGhost, ExpHead } from "@/components/experiences/ExpKit";
import Reveal from "@/components/experiences/ExpReveal";
import { CloseCta, Cards } from "@/components/experiences/ExpBlocks";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { experiencesServiceGroups, experiencesServices, grouped, portfolio } from "@/content/sitemap";
import { expFaqs, expHome, expProcess } from "@/content/copy/experiences";
import { expGroupImage } from "@/content/exp-visuals";
import { site } from "@/lib/site";
import { areaServedSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: expHome.metaTitle },
  description: expHome.metaDescription,
  alternates: { canonical: "/" },
};

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.experiencesUrl}/#website`,
      url: site.experiencesUrl,
      name: "Xane Experiences",
      inLanguage: "en-IN",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.experiencesUrl}/#business`,
      name: "Xane Experiences",
      url: site.experiencesUrl,
      image: `${site.experiencesUrl}/images/exp-hero.jpg`,
      parentOrganization: { "@type": "Organization", name: site.name, url: site.url },
      telephone: site.phone,
      email: site.email,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.postal,
        addressCountry: site.address.country,
      },
      geo: { "@type": "GeoCoordinates", latitude: 31.9579, longitude: 77.1095 },
      areaServed: areaServedSchema,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Xane Experiences Hospitality Services",
        itemListElement: experiencesServices.map((s, idx) => ({
          "@type": "Offer",
          position: idx + 1,
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.summary,
            url: `${site.experiencesUrl}/services/${s.slug}`,
          },
        })),
      },
    },
  ],
};

export default function Page() {
  const groups = grouped(experiencesServices, experiencesServiceGroups);
  // Lead with our sharpest real client photograph (Kriday Villa, shot by the Xane crew).
  const lead = portfolio.find((p) => p.slug === "kriday-villa") ?? portfolio[0];
  const others = portfolio.filter((p) => p.slug !== lead.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ExpHeader />
      <main>
        {/* 1. Full-bleed editorial lodge hero */}
        <MountainHero>
          <h1
            className="rise max-w-4xl text-balance font-serif text-[clamp(2.8rem,6.8vw,6rem)] font-light leading-[1.0] tracking-[-0.025em] text-pine"
            style={{ animationDelay: "0.06s" }}
          >
            {expHome.h1}
          </h1>
          <p
            className="rise mx-auto mt-6 max-w-2xl text-pretty text-base font-normal leading-relaxed text-[#273d33] sm:text-xl"
            style={{ animationDelay: "0.14s" }}
          >
            {expHome.sub}
          </p>
        </MountainHero>

        {/* Quiet editorial credentials strip */}
        <div className="border-b border-pine/10 bg-linen">
          <ExpContainer className="grid grid-cols-2 divide-x divide-pine/10 sm:grid-cols-4">
            {[
              { value: "6", label: "Featured properties" },
              { value: "100+", label: "Group clients" },
              { value: "Est. 2020", label: "Based in Kullu" },
              { value: "B2B Only", label: "For property owners" },
            ].map((item) => (
              <div key={item.label} className="px-3 py-6 first:pl-0 sm:px-6">
                <p className="font-serif text-2xl font-light text-pine sm:text-[1.75rem]">{item.value}</p>
                <p className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-copper-deep">
                  {item.label}
                </p>
              </div>
            ))}
          </ExpContainer>
        </div>

        {/* 2. Portfolio: real property photographs lead */}
        <section aria-labelledby="props-h" className="py-24 sm:py-32">
          <ExpContainer>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Reveal>
                <ExpHead
                  id="props-h"
                  kicker="Selected Portfolio"
                  heading={expHome.portfolio.heading}
                  body={expHome.portfolio.body}
                />
              </Reveal>
              <ExpGhost href="/portfolio">{expHome.secondary}</ExpGhost>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-[1.22fr_1fr]">
              <Reveal>
                <Link
                  href={`/portfolio/${lead.slug}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-pine/10 sm:aspect-[16/11] lg:aspect-auto lg:h-full"
                >
                  <Image
                    src={lead.image}
                    alt={lead.title}
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 text-snow sm:p-9">
                    <div>
                      <p className="text-[0.65rem] font-medium uppercase tracking-[0.26em] text-snow/80">
                        {lead.location}
                      </p>
                      <p className="mt-2 font-serif text-3xl font-light sm:text-4xl">{lead.title}</p>
                    </div>
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-snow/35 bg-white/10 backdrop-blur-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>

              <ul className="grid grid-cols-2 gap-5">
                {others.map((p, i) => (
                  <li key={p.slug} className={i === others.length - 1 && others.length % 2 ? "col-span-2" : ""}>
                    <Reveal delay={i * 0.05}>
                      <Link href={`/portfolio/${p.slug}`} className="group block">
                        <div
                          className={`relative overflow-hidden rounded-2xl border border-pine/10 bg-stone/25 ${
                            i === others.length - 1 && others.length % 2 ? "aspect-[16/8]" : "aspect-square"
                          }`}
                        >
                          <Image
                            src={p.image}
                            alt={p.title}
                            fill
                            sizes="(min-width: 1024px) 22vw, 50vw"
                            className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
                          />
                        </div>
                        <p className="exp-kicker mt-3">{p.location}</p>
                        <p className="mt-1 font-serif text-lg text-pine transition-colors group-hover:text-copper-deep sm:text-xl">
                          {p.title}
                        </p>
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </ExpContainer>
        </section>

        {/* 3. Services in two refined editorial panels */}
        <section aria-labelledby="svc-h" className="paper-grain border-t border-pine/10 bg-linen py-24 sm:py-32">
          <ExpContainer>
            <Reveal>
              <ExpHead
                id="svc-h"
                kicker="Hospitality Services"
                heading={expHome.services.heading}
                body={expHome.services.body}
              />
            </Reveal>
            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              {groups.map((g, gi) => (
                <Reveal key={g.label} delay={gi * 0.08}>
                  <div className="group/card overflow-hidden rounded-2xl border border-pine/10 bg-snow">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={expGroupImage[g.label].src}
                        alt={expGroupImage[g.label].alt}
                        fill
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover/card:scale-[1.03]"
                      />
                    </div>
                    <div className="p-7 sm:p-9">
                      <p className="exp-kicker mb-2">0{gi + 1} · {g.label}</p>
                      <h3 className="font-serif text-3xl font-light text-pine">
                        {g.label === "Run" ? "Run the property" : "Grow the bookings"}
                      </h3>
                      <ul className="mt-6 divide-y divide-pine/10 border-y border-pine/10">
                        {g.items.map((s) => (
                          <li key={s.slug}>
                            <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-4 py-4">
                              <span>
                                <span className="block font-serif text-lg text-pine transition-colors group-hover:text-copper-deep">
                                  {s.title}
                                </span>
                                <span className="block text-sm font-light text-ink-soft">{s.summary}</span>
                              </span>
                              <ArrowUpRight
                                aria-hidden="true"
                                className="size-4 shrink-0 text-copper-deep transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              />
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

        {/* 4. The difference: staggered magazine photo pair (zero captioned shots!) */}
        <section aria-labelledby="diff-h" className="py-24 sm:py-32">
          <ExpContainer className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <ExpHead
                id="diff-h"
                kicker="The Advantage"
                heading={expHome.difference.heading}
                body={expHome.difference.body}
              />
              <a
                href={`${site.mediaUrl}/services/crm-development`}
                className="ink-link mt-8 min-h-11 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-copper-deep"
              >
                See what the tech team builds <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-2xl border border-pine/10">
                  <Image
                    src="/images/clients/kriday-attic.jpg"
                    alt="Attic room at Kriday Villa, shot by the Xane crew"
                    fill
                    sizes="(min-width: 1024px) 22vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-pine/10">
                  <Image
                    src="/images/exp-sanctuary.jpg"
                    alt="Private Himalayan villa terrace at dawn with copper kettle and chai"
                    fill
                    sizes="(min-width: 1024px) 22vw, 45vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </ExpContainer>
        </section>

        {/* 5. Process */}
        <section aria-labelledby="proc-h" className="border-t border-pine/10 bg-linen py-24 sm:py-32">
          <ExpContainer>
            <Reveal>
              <ExpHead
                id="proc-h"
                kicker="How We Engage"
                heading={expHome.process.heading}
                body={expHome.process.body}
              />
            </Reveal>
            <div className="mt-14">
              <Cards tone="exp" items={expProcess.items} numbered />
            </div>
          </ExpContainer>
        </section>

        {/* 6. Questions */}
        <section aria-labelledby="faq-h" className="py-24">
          <ExpContainer className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <ExpHead id="faq-h" kicker="FAQ" heading="Questions owners ask" />
            <Accordion className="w-full divide-y divide-pine/10 border-y border-pine/10">
              {expFaqs.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-none">
                  <AccordionTrigger className="min-h-15 py-5 text-left font-serif text-xl font-normal text-pine hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-5 text-base font-light leading-relaxed text-ink-soft">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ExpContainer>
        </section>

        <ExpContainer className="pb-24">
          <CloseCta
            tone="exp"
            href="/partner"
            label={expHome.primary}
            heading={expHome.close.heading}
            body={expHome.close.body}
          />
        </ExpContainer>
      </main>
      <ExpFooter />
    </>
  );
}
