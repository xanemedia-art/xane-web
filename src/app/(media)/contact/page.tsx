import type { Metadata } from "next";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { BrandIcon } from "@/components/BrandLogo";
import Header from "@/components/Header";
import ContactForm from "@/components/media/ContactForm";
import { MediaFooter } from "@/components/media/MediaShell";
import { Container } from "@/components/media/Kit";
import { mediaPages } from "@/content/copy/media-pages";
import { site, waLink } from "@/lib/site";

const c = mediaPages.contact;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/contact" } };

const ld = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  mainEntity: {
    "@type": "ProfessionalService",
    name: site.name,
    telephone: site.phone,
    email: site.email,
    openingHours: "Mo-Su 00:00-23:59",
    address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postal, addressCountry: site.address.country },
  },
};

export default function Page() {
  const rows = [
    { brand: "whatsapp" as const, icon: null, label: "WhatsApp", value: site.phone, href: waLink("Hi Xane Media, I'd like to talk about a project.") },
    { brand: null, icon: Phone, label: "Call", value: site.phone, href: site.phoneHref },
    { brand: null, icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { brand: "google-maps" as const, icon: MapPin, label: "Office (Google Maps)", value: `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}`, href: site.mapsUrl },
    { brand: null, icon: Clock, label: "Hours", value: "Open 24 hours, visits by appointment" },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Header />
      <main>
        <Container className="grid gap-14 pb-28 pt-36 sm:pt-44 lg:grid-cols-2">
          <div>
            <h1 className="rise text-balance font-display text-[clamp(2.4rem,5vw,4.2rem)] font-bold leading-[1.02] tracking-[-0.03em]">{c.h1}</h1>
            <p className="rise mt-6 max-w-md text-lg leading-relaxed text-steel" style={{ animationDelay: "0.1s" }}>{c.sub}</p>
            <dl className="mt-12 divide-y divide-line border-y border-line">
              {rows.map(({ brand, icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4 py-5">
                  {brand ? (
                    <BrandIcon brand={brand} size={20} className="mt-0.5" />
                  ) : (
                    Icon && <Icon className="mt-0.5 size-5 shrink-0 text-signal" aria-hidden="true" />
                  )}
                  <div>
                    <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-steel">{label}</dt>
                    <dd className="mt-1 text-lg">
                      {href ? <a href={href} className="underline-offset-4 hover:text-signal hover:underline">{value}</a> : value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
          <div className="glass self-start rounded-2xl p-6 sm:p-10">
            <h2 className="font-display text-2xl font-semibold">Send a message</h2>
            <p className="mb-8 mt-2 text-sm text-steel">For a project, the <a href="/quote" className="text-signal underline-offset-4 hover:underline">quote form</a> gets you a faster answer.</p>
            <ContactForm />
          </div>
        </Container>
      </main>
      <MediaFooter />
    </>
  );
}
