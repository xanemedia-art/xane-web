import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import HeroBackdrop from "@/components/hero/HeroBackdrop";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import FlowDiagram from "@/components/media/FlowDiagram";
import ServicePeekList from "@/components/media/ServicePeekList";
import { Container, GhostButton, PrimaryButton, SectionHead } from "@/components/media/Kit";
import { MediaFooter } from "@/components/media/MediaShell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { grouped, mediaServiceGroups, mediaServices, portfolio } from "@/content/sitemap";
import { mediaFaqs, mediaHome, mediaProcess } from "@/content/copy/media-pages";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: mediaHome.metaTitle },
  description: mediaHome.metaDescription,
  alternates: { canonical: "/" },
};

const groups = grouped(mediaServices, mediaServiceGroups);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  image: `${site.url}/images/og.jpg`,
  telephone: site.phone,
  email: site.email,
  foundingDate: String(site.founded),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postal,
    addressCountry: site.address.country,
  },
  areaServed: ["Kullu", "Manali", "Himachal Pradesh", "Punjab", "Utah"],
  sameAs: [site.instagram, site.mapsUrl],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="top">
        {/* 1. Hero: the one 3D scene on the site */}
        <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32">
          <HeroBackdrop />
          <Container className="pointer-events-none relative z-10">
            <div className="pointer-events-auto max-w-3xl">
              <h1 className="rise glitch signal-shadow text-balance font-display text-[clamp(2.6rem,6.4vw,5.8rem)] font-extrabold leading-[1.0] tracking-[-0.025em]">
                {mediaHome.h1}
              </h1>
              <p className="rise mt-7 max-w-xl text-pretty text-lg leading-relaxed text-steel sm:text-xl" style={{ animationDelay: "0.1s" }}>
                {mediaHome.sub}
              </p>
              <div className="rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: "0.2s" }}>
                <PrimaryButton href="/quote">{mediaHome.primary}</PrimaryButton>
                <GhostButton href="/services">{mediaHome.secondary}</GhostButton>
              </div>
              <p className="rise mt-10 text-sm text-steel" style={{ animationDelay: "0.3s" }}>
                {site.address.street}, {site.address.city} · Open 24 hours by appointment
              </p>
            </div>
          </Container>
        </section>

        {/* 2. Services, grouped, with a picture that follows the pointer */}
        <section aria-labelledby="services-h" className="py-28 sm:py-36">
          <Container>
            <Reveal>
              <SectionHead id="services-h" heading={mediaHome.services.heading} body={mediaHome.services.body} />
            </Reveal>
            <div className="mt-14">
              <ServicePeekList groups={groups} />
            </div>
          </Container>
        </section>

        {/* 3. The difference: one system, drawn */}
        <section aria-labelledby="diff-h" className="border-y border-line bg-graphite/50 py-28 sm:py-36">
          <Container className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <SectionHead id="diff-h" heading={mediaHome.difference.heading} body={mediaHome.difference.body} />
              <Link href="/services/crm-development" className="mt-8 inline-flex min-h-11 items-center gap-2 text-signal underline-offset-4 hover:underline">
                See CRM development <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="glass rounded-[2rem] p-5 sm:p-8">
                <FlowDiagram />
              </div>
            </Reveal>
          </Container>
        </section>

        {/* 4. Clients, as real photographs */}
        <section aria-labelledby="work-h" className="py-28 sm:py-36">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Reveal>
                <SectionHead id="work-h" heading={mediaHome.clients.heading} body={mediaHome.clients.body} />
              </Reveal>
              <Link href="/work" className="inline-flex min-h-11 items-center gap-2 text-signal underline-offset-4 hover:underline">
                See all clients <span aria-hidden="true">→</span>
              </Link>
            </div>
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {portfolio.map((p, i) => (
                <li key={p.slug}>
                  <Reveal delay={(i % 3) * 0.06}>
                    <Link href={`/work/${p.slug}`} className="block rounded-3xl">
                      <TiltCard className="h-full">
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                        </div>
                        <div className="relative p-6">
                          <p className="text-sm text-steel">{p.location}</p>
                          <p className="mt-1 font-display text-xl font-semibold">{p.title}</p>
                        </div>
                      </TiltCard>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* 5. Process: the order is the content, so steps are numbered */}
        <section aria-labelledby="process-h" className="border-y border-line bg-graphite/50 py-28 sm:py-36">
          <Container>
            <Reveal>
              <SectionHead id="process-h" heading={mediaHome.process.heading} body={mediaHome.process.body} />
            </Reveal>
            <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
              <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-signal via-line to-line md:block" />
              {mediaProcess.items.map((s, i) => (
                <li key={s.title} className="relative">
                  <Reveal delay={i * 0.08}>
                    <span className="relative z-10 flex size-12 items-center justify-center rounded-full border border-signal/60 bg-void font-display text-sm font-semibold tabular-nums text-signal">
                      {i + 1}
                    </span>
                    <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-steel">{s.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* 6. People */}
        <section aria-labelledby="about-h" className="py-28 sm:py-36">
          <Container className="grid items-center gap-12 md:grid-cols-[300px_1fr] lg:gap-20">
            <Reveal>
              <div className="relative aspect-[4/5] w-full max-w-[300px] overflow-hidden rounded-3xl border border-line">
                <Image src="/images/founder.jpg" alt="Portrait placeholder for Shalimar Sharma, founder of Xane Media" fill sizes="300px" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <SectionHead id="about-h" heading={mediaHome.about.heading} body={mediaHome.about.body} />
              <p className="mt-8 font-display text-lg font-semibold">Shalimar Sharma</p>
              <p className="text-sm text-steel">Founder, Xane Media</p>
              <Link href="/about" className="mt-6 inline-flex min-h-11 items-center gap-2 text-signal underline-offset-4 hover:underline">
                Read about the studio <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </Container>
        </section>

        {/* 7. Questions: the calm section before the close */}
        <section aria-labelledby="faq-h" className="border-t border-line py-28">
          <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHead id="faq-h" heading="Questions owners ask us" body="Pricing, service area, tools and support." />
            <Accordion className="w-full">
              {mediaFaqs.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-line">
                  <AccordionTrigger className="min-h-14 text-left text-lg font-medium hover:no-underline">{f.q}</AccordionTrigger>
                  <AccordionContent className="max-w-2xl text-base leading-relaxed text-steel">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Container>
        </section>

        {/* 8. Close: the action, set large */}
        <section aria-labelledby="close-h" className="relative overflow-hidden border-t border-line py-32 sm:py-40">
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-signal/20 blur-[130px]" />
          <Container className="relative text-center">
            <h2 id="close-h" className="glitch signal-shadow mx-auto max-w-4xl text-balance font-display text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[1.02]">
              {mediaHome.close.heading}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-steel">{mediaHome.close.body}</p>
            <div className="mt-10 flex justify-center">
              <PrimaryButton href="/quote" large>{mediaHome.primary}</PrimaryButton>
            </div>
          </Container>
        </section>
      </main>
      <MediaFooter />
    </>
  );
}
