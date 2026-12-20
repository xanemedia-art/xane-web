import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { MediaFooter } from "@/components/media/MediaShell";
import { Container, GhostButton, PrimaryButton, SectionHead } from "@/components/media/Kit";
import { AutomationMock, BrowserMock, CrmMock, EcommerceMock, Mock, SearchMock } from "@/components/media/Mocks";
import { ToolBadge } from "@/components/BrandLogo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { groupMeta } from "@/content/media-groups";
import { mediaServiceProblemImage } from "@/content/media-service-images";
import type { ServiceCopy } from "@/content/copy/types";
import type { Entry } from "@/content/sitemap";
import { mediaHome } from "@/content/copy/media-pages";
import { site } from "@/lib/site";
import { areaServedSchema } from "@/lib/seo";

/**
 * One layout for all 14 Xane Media services. Screens:
 * hero (copy + live UI preview), problem (copy + photo), includes (open list),
 * steps (numbered, order matters), tools + questions (calm), related, close.
 */
export default function ServiceTemplate({ slug, group, c, related }: { slug: string; group: string; c: ServiceCopy; related: Entry[] }) {
  const g = groupMeta[group];
  const problemImg = mediaServiceProblemImage[slug] ?? { src: g.image, alt: g.alt };
  const renderHeroVisual = () => {
    if (slug === "business-automation") return <AutomationMock />;
    if (slug === "ecommerce-websites") return <EcommerceMock />;
    if (slug === "web-development" || slug === "landing-pages" || slug === "website-maintenance-hosting") {
      return <BrowserMock image={problemImg.src} />;
    }
    if (slug === "crm-development" || slug === "database-management" || slug === "custom-apps") return <CrmMock />;
    if (slug === "seo-google-business-profile" || slug === "performance-marketing") return <SearchMock />;
    return <Mock kind="photo" image={problemImg.src} alt={problemImg.alt} />;
  };
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: c.h1,
        description: c.metaDescription,
        serviceType: c.metaTitle,
        areaServed: areaServedSchema,
        provider: { "@type": "ProfessionalService", name: site.name, url: site.url, telephone: site.phone },
        url: `${site.url}/services/${slug}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
          { "@type": "ListItem", position: 3, name: c.h1, item: `${site.url}/services/${slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Header />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-20 h-[34rem] w-[34rem] rounded-full bg-signal/15 blur-[140px]" />
          <Container className="relative grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
            <div>
              <nav aria-label="Breadcrumb" className="rise mb-6 text-sm text-steel">
                <Link href="/services" className="hover:text-paper">Services</Link>
                <span aria-hidden="true" className="mx-2">/</span>
                <span className="text-paper/80">{group}</span>
              </nav>
              <h1 className="rise text-balance font-display text-[clamp(2.3rem,5vw,4.4rem)] font-extrabold leading-[1.03] tracking-[-0.025em]" style={{ animationDelay: "0.05s" }}>
                {c.h1}
              </h1>
              <p className="rise mt-6 max-w-xl text-pretty text-lg leading-relaxed text-steel" style={{ animationDelay: "0.1s" }}>{c.sub}</p>
              <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.15s" }}>
                <PrimaryButton href={`/quote?service=${slug}`}>{mediaHome.primary}</PrimaryButton>
                <GhostButton href="#questions">Read the questions</GhostButton>
              </div>
            </div>
            <div className="rise" style={{ animationDelay: "0.2s" }}>
              {renderHeroVisual()}
            </div>
          </Container>
        </section>

        {/* Problem */}
        <section className="border-y border-line bg-graphite/50 py-24 sm:py-32">
          <Container className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
            <Reveal>
              <SectionHead heading={c.problem.heading} body={c.problem.body} />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line-strong">
                <Image src={problemImg.src} alt={problemImg.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
            </Reveal>
          </Container>
        </section>

        {/* Includes: an open list, not a card grid */}
        <section className="py-24 sm:py-32">
          <Container>
            <Reveal>
              <SectionHead heading={c.includes.heading} />
            </Reveal>
            <dl className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
              {c.includes.items.map((it, i) => (
                <Reveal key={it.title} delay={(i % 2) * 0.06}>
                  <div className="border-t border-line pt-6">
                    <dt className="font-display text-xl font-semibold sm:text-2xl">{it.title}</dt>
                    <dd className="mt-3 max-w-md leading-relaxed text-steel">{it.body}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </Container>
        </section>

        {/* Steps */}
        <section className="border-y border-line bg-graphite/50 py-24 sm:py-32">
          <Container>
            <Reveal>
              <SectionHead heading={c.steps.heading} />
            </Reveal>
            <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
              <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-signal via-line to-line md:block" />
              {c.steps.items.map((s, i) => (
                <li key={s.title} className="relative">
                  <Reveal delay={i * 0.08}>
                    <span className="relative z-10 flex size-12 items-center justify-center rounded-full border border-signal/60 bg-void font-display text-sm font-semibold tabular-nums text-signal">{i + 1}</span>
                    <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-steel">{s.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Tools + questions */}
        <section id="questions" aria-labelledby="q-h" className="scroll-mt-28 py-24 sm:py-32">
          <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionHead id="q-h" heading="Questions about this service" />
              {c.tools && (
                <div className="mt-10">
                  <h3 className="text-sm font-medium text-paper">Tools and platforms we use</h3>
                  <ul className="mt-4 flex flex-wrap gap-2.5">
                    {c.tools.map((t) => (
                      <ToolBadge key={t} label={t} tone="media" />
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <Accordion className="w-full">
              {c.faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-line">
                  <AccordionTrigger className="min-h-14 text-left text-lg font-medium hover:no-underline">{f.q}</AccordionTrigger>
                  <AccordionContent className="max-w-2xl text-base leading-relaxed text-steel">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Container>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section aria-labelledby="rel-h" className="border-t border-line py-20">
            <Container>
              <h2 id="rel-h" className="font-display text-2xl font-semibold">Often paired with</h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/services/${r.slug}`} className="group glass flex h-full flex-col justify-between gap-6 rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-0.5">
                      <span>
                        <span className="block font-display text-lg font-semibold">{r.title}</span>
                        <span className="mt-2 block text-sm text-steel">{r.summary}</span>
                      </span>
                      <span aria-hidden="true" className="text-signal transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}

        {/* Close */}
        <section aria-labelledby="close-h" className="relative overflow-hidden border-t border-line py-28 sm:py-36">
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-signal/20 blur-[130px]" />
          <Container className="relative text-center">
            <h2 id="close-h" className="mx-auto max-w-3xl text-balance font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.04]">
              {mediaHome.close.heading}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-steel">{mediaHome.close.body}</p>
            <div className="mt-10 flex justify-center">
              <PrimaryButton href={`/quote?service=${slug}`} large>{mediaHome.primary}</PrimaryButton>
            </div>
          </Container>
        </section>
      </main>
      <MediaFooter />
    </>
  );
}
