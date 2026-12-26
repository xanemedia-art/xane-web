import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import MediaHero from "@/components/hero/MediaHero";
import ClientWork from "@/components/media/ClientWork";
import FlowDiagram from "@/components/media/FlowDiagram";
import ServicePeekList from "@/components/media/ServicePeekList";
import { Container, PrimaryButton, SectionHead } from "@/components/media/Kit";
import { MediaFooter } from "@/components/media/MediaShell";
import { Faqs } from "@/components/copy/Blocks";
import { grouped, mediaServiceGroups, mediaServices } from "@/content/sitemap";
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
  { value: "HP · UK · PB · UT", label: "Service regions" },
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
      logo: `${site.url}/images/brand/xane-media-logo-black.png`,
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
      geo: { "@type": "GeoCoordinates", latitude: 31.9579, longitude: 77.1095 },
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
        {/* Night mountain opening */}
        <MediaHero
          h1={mediaHome.h1}
          sub={mediaHome.sub}
          primary={mediaHome.primary}
          secondary={mediaHome.secondary}
          proofFacts={proofFacts}
        />

        {/* Client work: real photographs, straight after the opening */}
        <section aria-labelledby="work-h" className="py-24 sm:py-28">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHead id="work-h" heading={mediaHome.clients.heading} body={mediaHome.clients.body} />
              <Link href="/work" className="ink-link min-h-11 text-sm font-medium text-signal">
                See all clients <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-12">
              <ClientWork />
            </div>
          </Container>
        </section>

        {/* Services: clean capability ledger */}
        <section aria-labelledby="services-h" className="border-t border-line py-24 sm:py-28">
          <Container>
            <SectionHead
              id="services-h"
              heading={mediaHome.services.heading}
              body={mediaHome.services.body}
            />
            <div className="mt-12">
              <ServicePeekList groups={groups} />
            </div>
          </Container>
        </section>

        {/* Architecture: regenerated Taste bowtie FlowDiagram */}
        <section aria-labelledby="diff-h" className="border-y border-line bg-graphite/40 py-24 sm:py-28">
          <Container className="grid items-center gap-10 xl:grid-cols-[0.68fr_1.32fr] xl:gap-14">
            <div>
              <SectionHead
                id="diff-h"
                heading={mediaHome.difference.heading}
                body={mediaHome.difference.body}
              />
              <Link
                href="/services/crm-development"
                className="ink-link mt-8 min-h-11 text-sm font-medium text-signal"
              >
                See CRM development <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <FlowDiagram />
          </Container>
        </section>

        {/* Process: numbered strictly because sequence IS the content */}
        <section aria-labelledby="process-h" className="border-y border-line bg-graphite/40 py-24 sm:py-28">
          <Container>
            <SectionHead
              id="process-h"
              heading={mediaHome.process.heading}
              body={mediaHome.process.body}
            />
            <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-[1.35rem] hidden h-px bg-gradient-to-r from-signal via-line-strong to-line md:block"
              />
              {mediaProcess.items.map((s, i) => (
                <li key={s.title} className="relative">
                  <span className="relative z-10 flex size-11 items-center justify-center rounded-full border border-signal/70 bg-void text-xs font-semibold tabular-nums text-signal">
                    {i + 1}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-paper">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-steel sm:text-[0.96rem]">{s.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Founder: words only until there is a real portrait */}
        <section aria-labelledby="about-h" className="py-24 sm:py-28">
          <Container className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end lg:gap-20">
            <SectionHead id="about-h" heading={mediaHome.about.heading} body={mediaHome.about.body} />
            <div className="md:pb-1 md:text-right">
              <p className="font-display text-lg font-semibold text-paper">Shalimar Sharma</p>
              <p className="mt-0.5 text-sm text-steel">Founder, Xane Media</p>
              <Link href="/about" className="ink-link mt-4 min-h-11 text-sm font-medium text-signal">
                Read about the studio <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </Container>
        </section>

        {/* Always-open FAQ (Taste motion.md: readable without clicks) */}
        <section aria-labelledby="faq-h" className="border-t border-line py-24 sm:py-28">
          <Container>
            <SectionHead
              id="faq-h"
              heading="Questions owners ask us"
              body="Pricing, service area, tools and support."
            />
            <div className="mt-12">
              <Faqs tone="media" items={mediaFaqs} />
            </div>
          </Container>
        </section>

        {/* Close */}
        <section aria-labelledby="close-h" className="relative overflow-hidden border-t border-line py-28 sm:py-32">
          <div
            aria-hidden="true"
            className="arch-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
          />
          <Container className="relative text-center">
            <h2
              id="close-h"
              className="mx-auto max-w-4xl text-balance font-display text-[clamp(2.4rem,6vw,5rem)] font-bold leading-[0.98] tracking-[-0.035em] text-paper"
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
