import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import HeroBackdrop from "@/components/hero/HeroBackdrop";
import Magnetic from "@/components/Magnetic";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import QuoteForm from "@/components/QuoteForm";
import { MediaFooter } from "@/components/media/MediaShell";
import { site, waLink } from "@/lib/site";
import { mediaFaqs, mediaHome, mediaProcess } from "@/content/copy/media-pages";

const services = [
  {
    no: "01",
    tag: "Web",
    title: "Web development",
    body: "Fast, search-ready websites and landing pages, from a simple business site to booking and e-commerce.",
    points: ["Business websites", "Booking and e-commerce", "Landing pages for ads"],
    img: "/images/web.jpg",
    alt: "Laptop showing a clean website, mountains through the window behind it",
  },
  {
    no: "02",
    tag: "Data",
    title: "CRMs and databases",
    body: "One place for your leads, customers and bookings, built around how your team already works.",
    points: ["Custom CRMs", "Database design", "Dashboards and reports"],
    img: "/images/crm.jpg",
    alt: "Dark glass dashboard with a rising line chart and one red data point",
  },
  {
    no: "03",
    tag: "Systems",
    title: "Automation and consulting",
    body: "We map how work moves through your business, then automate the repetitive parts: follow-ups, WhatsApp, invoices.",
    points: ["WhatsApp and lead automation", "Process consulting", "Custom apps"],
    img: "/images/automation.jpg",
    alt: "Notebook with a hand-drawn flowchart beside a phone chat and a cup of chai",
  },
];

const steps = mediaProcess.items.map((s, i) => ({ no: String(i + 1).padStart(2, "0"), ...s }));

const clients = ["Kailasha, The Himalayan Village", "Fyra Group", "Himalayan Kothi", "Kriday Villa", "The Aangan", "IAT Himalaya"];

const faqs = mediaFaqs;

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
  knowsAbout: ["Web development", "CRM development", "Database design", "Business automation", "Consulting"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />

      <main id="top">
        {/* HERO */}
        <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32">
          <HeroBackdrop />
          <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-6">
            <div className="pointer-events-auto max-w-3xl">
              <div className="rise">
                <p className="eyebrow">{mediaHome.eyebrow}</p>
              </div>
              <div className="rise" style={{ animationDelay: "0.08s" }}>
                <h1 className="glitch signal-shadow mt-6 font-display text-[clamp(2.5rem,6.2vw,5.6rem)] font-extrabold leading-[1.02] tracking-[-0.02em]">
                  {mediaHome.h1}
                </h1>
              </div>
              <div className="rise" style={{ animationDelay: "0.16s" }}>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-steel sm:text-xl">
                  {mediaHome.sub}
                </p>
              </div>
              <div className="rise" style={{ animationDelay: "0.24s" }}>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Magnetic>
                    <a
                      href="#quote"
                      className="inline-flex min-h-14 items-center gap-3 rounded-full bg-signal px-8 font-semibold text-white transition-colors hover:bg-[#ff4a4a]"
                    >
                      {mediaHome.primary} <span aria-hidden="true">→</span>
                    </a>
                  </Magnetic>
                  <Magnetic>
                    <Link href="/services" className="glass inline-flex min-h-14 items-center rounded-full px-8 font-medium text-paper">
                      {mediaHome.secondary}
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </div>
          </div>
          <p className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 font-mono text-xs uppercase tracking-[0.2em] text-steel/80">
            Scroll
          </p>
        </section>

        {/* SERVICES */}
        <section id="services" className="relative mx-auto max-w-7xl px-6 py-28">
          <Reveal>
            <p className="eyebrow">{"// "}Services</p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight">
              {mediaHome.services.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-steel">{mediaHome.services.body}</p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.no} delay={i * 0.08}>
                <TiltCard className="h-full">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={s.img}
                      alt={s.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="relative p-7">
                    <p className="font-mono text-xs text-signal">
                      {s.no} / {s.tag.toUpperCase()}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-steel">{s.body}</p>
                    <ul className="mt-5 grid gap-2 font-mono text-[0.8rem] text-paper/85">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-center gap-2">
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="glass mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl px-7 py-6">
              <p className="max-w-2xl text-steel">
                <span className="block font-display text-xl text-paper">{mediaHome.difference.heading}</span>
                <span className="mt-2 block">{mediaHome.difference.body}</span>
              </p>
              <a href={site.experiencesUrl} className="font-mono text-sm uppercase tracking-[0.15em] text-signal hover:text-[#ff6b6b]">
                Visit Xane Experiences ↗
              </a>
            </div>
          </Reveal>
        </section>

        {/* PROCESS */}
        <section id="process" className="border-y border-line bg-graphite/60">
          <div className="mx-auto max-w-7xl px-6 py-28">
            <Reveal>
              <p className="eyebrow">{"// "}How it works</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight">
                {mediaHome.process.heading}
              </h2>
            </Reveal>
            <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.no} className="bg-void">
                  <Reveal delay={i * 0.08} className="h-full p-8">
                    <p className="font-display text-5xl font-extrabold text-signal/90">{s.no}</p>
                    <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-steel">{s.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* WORK / PROOF */}
        <section id="work" className="py-28">
          <div className="mx-auto max-w-7xl px-6">
            <Reveal>
              <p className="eyebrow">{"// "}Who we work with</p>
              <h2 className="mt-4 max-w-3xl font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight">
                {mediaHome.clients.heading}
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 overflow-hidden border-y border-line py-8" aria-label="Clients">
            <ul className="marquee flex w-max gap-16 pr-16">
              {[...clients, ...clients].map((c, i) => (
                <li
                  key={i}
                  aria-hidden={i >= clients.length}
                  className="whitespace-nowrap font-display text-2xl font-semibold text-paper/80 sm:text-3xl"
                >
                  {c}
                  <span aria-hidden="true" className="ml-16 text-signal">
                    ✦
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mx-auto max-w-7xl px-6">
            <Reveal>
              <p className="mt-8 max-w-2xl text-steel">
                {mediaHome.clients.body}
              </p>
            </Reveal>
          </div>
        </section>

        {/* ABOUT / FOUNDER */}
        <section id="about" className="mx-auto max-w-7xl px-6 pb-28">
          <Reveal>
            <div className="glass grid items-center gap-10 rounded-[2rem] p-6 sm:p-10 md:grid-cols-[260px_1fr]">
              <div className="relative aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-3xl">
                <Image src="/images/founder.jpg" alt="Founder photo placeholder" fill sizes="260px" className="object-cover" />
              </div>
              <div>
                <p className="eyebrow">{"// "}About</p>
                <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">{mediaHome.about.heading}</h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-steel">
                  {mediaHome.about.body}
                </p>
                <p className="mt-6 font-display text-lg font-semibold">Shalimar Sharma</p>
                <p className="text-sm text-steel">Founder, Xane Media</p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* QUOTE */}
        <section id="quote" className="relative overflow-hidden border-t border-line">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-signal/25 blur-[120px]"
          />
          <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-28 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <p className="eyebrow">{"// "}Custom quote</p>
              <h2 className="glitch signal-shadow mt-4 font-display text-[clamp(2.2rem,4.5vw,3.75rem)] font-extrabold leading-[1.05]">
                {mediaHome.close.heading}
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-steel">
                {mediaHome.close.body}
              </p>
              <div className="mt-10 grid gap-3 font-mono text-sm">
                <a href={waLink("Hi Xane Media, I'd like to talk about a project.")} className="text-paper hover:text-signal">
                  WhatsApp · {site.phone}
                </a>
                <a href={site.phoneHref} className="text-paper hover:text-signal">
                  Call · {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="text-paper hover:text-signal">
                  Email · {site.email}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="glass rounded-[2rem] p-6 sm:p-9">
                <QuoteForm />
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-4xl px-6 pb-28">
          <Reveal>
            <p className="eyebrow">{"// "}Questions</p>
            <h2 className="mt-4 font-display text-3xl font-semibold">Questions owners ask us</h2>
          </Reveal>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl text-signal transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-steel">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <MediaFooter />
    </>
  );
}
