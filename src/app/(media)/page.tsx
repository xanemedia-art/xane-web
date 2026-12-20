import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import MediaHero from "@/components/hero/MediaHero";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import FlowDiagram from "@/components/media/FlowDiagram";
import ServicePeekList from "@/components/media/ServicePeekList";
import { Container, PrimaryButton, SectionHead } from "@/components/media/Kit";
import { MediaFooter } from "@/components/media/MediaShell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { grouped, mediaServiceGroups, mediaServices, portfolio } from "@/content/sitemap";
import { mediaFaqs, mediaHome, mediaProcess } from "@/content/copy/media-pages";
import { site } from "@/lib/site";
import { areaServedSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: mediaHome.metaTitle },
  description: mediaHome.metaDescription,
  alternates: { canonical: "/" },
};

const groups = grouped(mediaServices, mediaServiceGroups);

const proofFacts = [
  { value: "100+", label: "Clients served" },
  { value: "2020", label: "Founded in Kullu" },
  { value: "4.3 ★", label: "Google rating" },
  { value: "HP · PB · UT", label: "Service regions" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en-IN",
      publisher: { "@id": `${site.url}/#business` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: site.name,
      url: site.url,
      image: `${site.url}/images/og.jpg`,
      logo: `${site.url}/images/og.jpg`,
      description:
        "Website development, custom CRM development, database management, WhatsApp automation, local SEO, social media marketing, Meta ads, branding and brand shoots from Kullu for Himachal Pradesh, Uttarakhand, Punjab and Utah.",
      telephone: site.phone,
      email: site.email,
      foundingDate: String(site.founded),
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.postal,
        addressCountry: site.address.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 31.9579,
        longitude: 77.1095,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
      areaServed: areaServedSchema,
      sameAs: [site.instagram, site.mapsUrl],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Xane Media Services",
        itemListElement: mediaServices.map((s, idx) => ({
          "@type": "Offer",
          position: idx + 1,
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.summary,
            url: `${site.url}/services/${s.slug}`,
          },
        })),
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="top">
        {/* 1. Minimalist Architectural Hero with scroll parallax (no wavy 3D mesh) */}
        <MediaHero
          h1={mediaHome.h1}
          sub={mediaHome.sub}
          primary={mediaHome.primary}
          secondary={mediaHome.secondary}
          proofFacts={proofFacts}
        />

        {/* 2. Services: numbered editorial capability ledger */}
        <section aria-labelledby="services-h" className="py-24 sm:py-32">
          <Container>
            <Reveal>
              <SectionHead
                id="services-h"
                kicker="01 · Capabilities"
                heading={mediaHome.services.heading}
                body={mediaHome.services.body}
              />
            </Reveal>
            <div className="mt-14">
              <ServicePeekList groups={groups} />
            </div>
          </Container>
        </section>

        {/* 3. The difference: one connected blueprint system */}
        <section aria-labelledby="diff-h" className="border-y border-line bg-graphite/60 py-24 sm:py-32">
          <Container className="grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
            <Reveal>
              <SectionHead
                id="diff-h"
                kicker="02 · Architecture"
                heading={mediaHome.difference.heading}
                body={mediaHome.difference.body}
              />
              <Link
                href="/services/crm-development"
                className="ink-link mt-8 min-h-11 font-mono text-xs uppercase tracking-[0.16em] text-signal"
              >
                See CRM development <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="dot-grid rounded-2xl border border-line-strong bg-void/80 p-5 sm:p-8 shadow-[0_32px_80px_-40px_rgb(0_0_0/0.95)]">
                <FlowDiagram />
              </div>
            </Reveal>
          </Container>
        </section>

        {/* 4. Clients: clean real photographs in architectural tilt frames */}
        <section aria-labelledby="work-h" className="py-24 sm:py-32">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Reveal>
                <SectionHead
                  id="work-h"
                  kicker="03 · Selected Work"
                  heading={mediaHome.clients.heading}
                  body={mediaHome.clients.body}
                />
              </Reveal>
              <Link
                href="/work"
                className="ink-link min-h-11 font-mono text-xs uppercase tracking-[0.16em] text-signal"
              >
                See all clients <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {portfolio.map((p, i) => (
                <li key={p.slug}>
                  <Reveal delay={(i % 3) * 0.05}>
                    <Link href={`/work/${p.slug}`} className="block rounded-2xl">
                      <TiltCard className="h-full">
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <Image
                            src={p.image}
                            alt={p.title}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />
                          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-void/65 px-2.5 py-1 font-mono text-[0.6rem] tabular-nums text-paper/85 backdrop-blur-md">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="relative flex items-end justify-between gap-4 p-5 sm:p-6">
                          <div>
                            <p className="font-mono text-[0.64rem] uppercase tracking-[0.15em] text-steel">{p.location}</p>
                            <p className="mt-1.5 font-display text-lg font-semibold tracking-[-0.02em] text-paper sm:text-xl">
                              {p.title}
                            </p>
                          </div>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-4 shrink-0 text-steel transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal"
                          />
                        </div>
                      </TiltCard>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* 5. Process: numbered architectural rail */}
        <section aria-labelledby="process-h" className="border-y border-line bg-graphite/60 py-24 sm:py-32">
          <Container>
            <Reveal>
              <SectionHead
                id="process-h"
                kicker="04 · How We Work"
                heading={mediaHome.process.heading}
                body={mediaHome.process.body}
              />
            </Reveal>
            <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-[1.35rem] hidden h-px bg-gradient-to-r from-signal via-line-strong to-line md:block"
              />
              {mediaProcess.items.map((s, i) => (
                <li key={s.title} className="relative">
                  <Reveal delay={i * 0.06}>
                    <span className="relative z-10 flex size-11 items-center justify-center rounded-full border border-signal/70 bg-void font-mono text-xs font-medium tabular-nums text-signal">
                      0{i + 1}
                    </span>
                    <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-paper">{s.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-steel sm:text-[0.95rem]">{s.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* 6. People: tasteful studio portrait placeholder */}
        <section aria-labelledby="about-h" className="py-24 sm:py-32">
          <Container className="grid items-center gap-12 md:grid-cols-[320px_1fr] lg:gap-20">
            <Reveal>
              <div className="relative aspect-[3/4] w-full max-w-[320px] overflow-hidden rounded-2xl border border-line-strong bg-graphite">
                <Image
                  src="/images/founder.jpg"
                  alt="Studio placeholder waiting for founder portrait of Shalimar Sharma"
                  fill
                  sizes="320px"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/90 via-void/40 to-transparent p-5">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-steel">
                    Portrait slot · Kullu Studio
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <SectionHead
                id="about-h"
                kicker="05 · Leadership"
                heading={mediaHome.about.heading}
                body={mediaHome.about.body}
              />
              <div className="mt-8 border-t border-line pt-6">
                <p className="font-display text-lg font-semibold tracking-[-0.01em] text-paper">Shalimar Sharma</p>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-steel">Founder, Xane Media</p>
              </div>
              <Link
                href="/about"
                className="ink-link mt-6 min-h-11 font-mono text-xs uppercase tracking-[0.16em] text-signal"
              >
                Read about the studio <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </Container>
        </section>

        {/* 7. FAQ */}
        <section aria-labelledby="faq-h" className="border-t border-line py-24 sm:py-28">
          <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHead
              id="faq-h"
              kicker="06 · FAQ"
              heading="Questions owners ask us"
              body="Pricing, service area, tools and support."
            />
            <Accordion className="w-full divide-y divide-line border-y border-line">
              {mediaFaqs.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-none">
                  <AccordionTrigger className="min-h-15 py-5 text-left text-base font-medium text-paper hover:no-underline sm:text-lg">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-5 text-sm leading-relaxed text-steel sm:text-base">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Container>
        </section>

        {/* 8. Close */}
        <section aria-labelledby="close-h" className="relative overflow-hidden border-t border-line py-28 sm:py-36">
          <div aria-hidden="true" className="arch-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/12 blur-[150px]" />
          <Container className="relative text-center">
            <p className="eyebrow mb-5">Start a conversation</p>
            <h2
              id="close-h"
              className="mx-auto max-w-4xl text-balance font-display text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.035em] text-paper"
            >
              {mediaHome.close.heading}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base text-steel sm:text-lg">{mediaHome.close.body}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <PrimaryButton href="/quote" large>{mediaHome.primary}</PrimaryButton>
            </div>
          </Container>
        </section>
      </main>
      <MediaFooter />
    </>
  );
}
