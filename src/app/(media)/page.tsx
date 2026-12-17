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

const steps = [
  { no: "01", title: "Free call", body: "We look at your business and tell you honestly what to fix first." },
  { no: "02", title: "Custom quote", body: "A written plan and price for exactly what you need. No packages, no padding." },
  { no: "03", title: "Build", body: "We design, build and test, with a working preview you can click through at each stage." },
  { no: "04", title: "Launch and support", body: "We go live, train your team and stay on call for fixes and the next idea." },
];

const clients = ["Kailasha, The Himalayan Village", "Fyra Group", "Himalayan Kothi", "Kriday Villa", "The Aangan", "IAT Himalaya"];

const faqs = [
  {
    q: "How much does a website or CRM cost?",
    a: "Every project gets its own quote, because a five-page website and a booking system with a CRM are very different jobs. Tell us what you need and we'll send a written price.",
  },
  {
    q: "Do you only work with businesses in Himachal?",
    a: "No. We're based in Kullu and work across Himachal Pradesh and Punjab, and with clients in Utah, USA. Calls and previews work from anywhere.",
  },
  {
    q: "Can you work with the tools we already use?",
    a: "Usually, yes. We connect websites and CRMs to WhatsApp, Google Sheets, payment gateways and booking platforms you already rely on.",
  },
  {
    q: "Who looks after the site once it's live?",
    a: "We can. Hosting, updates and fixes can be part of your quote, or we hand everything over to your team with training.",
  },
];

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
                <p className="eyebrow">Web · CRM · Data · Automation</p>
              </div>
              <div className="rise" style={{ animationDelay: "0.08s" }}>
                <h1 className="glitch signal-shadow mt-6 font-display text-[clamp(2.5rem,6.2vw,5.6rem)] font-extrabold leading-[1.02] tracking-[-0.02em]">
                  We build the systems your business runs on.
                </h1>
              </div>
              <div className="rise" style={{ animationDelay: "0.16s" }}>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-steel sm:text-xl">
                  Websites, CRMs, databases and automation, engineered in Kullu for businesses that want to run faster.
                  Every project starts with a custom quote.
                </p>
              </div>
              <div className="rise" style={{ animationDelay: "0.24s" }}>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Magnetic>
                    <a
                      href="#quote"
                      className="inline-flex min-h-14 items-center gap-3 rounded-full bg-signal px-8 font-semibold text-white transition-colors hover:bg-[#ff4a4a]"
                    >
                      Get a custom quote <span aria-hidden="true">→</span>
                    </a>
                  </Magnetic>
                  <Magnetic>
                    <Link href="/services" className="glass inline-flex min-h-14 items-center rounded-full px-8 font-medium text-paper">
                      See what we build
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
            <p className="eyebrow">{"// "}What we build</p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight">
              Three things, done properly.
            </h2>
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
                <span className="text-paper">Also from our team:</span> brand photo and video shoots, social media, and
                360° management for hotels and restaurants.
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
                From first call to live system.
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
                Trusted by stays and brands across the valley.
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
                Full case studies are on the way. Ask us on the call and we&apos;ll walk you through the work.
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
                <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">Born in the mountains. Built for the world.</h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-steel">
                  Xane Media is a small team in Kullu, Himachal Pradesh, building websites and business systems since{" "}
                  {site.founded}. We work with businesses across Himachal, Punjab and Utah, USA.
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
                Tell us what you need.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-steel">
                A few answers and we&apos;ll come back with a written plan and price.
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
            <h2 className="mt-4 font-display text-3xl font-semibold">Before you ask.</h2>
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
