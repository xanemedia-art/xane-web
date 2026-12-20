import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandIcon } from "@/components/BrandLogo";
import ExpShell from "@/components/experiences/ExpShell";
import PartnerForm from "@/components/experiences/PartnerForm";
import { expPages } from "@/content/copy/experiences";
import { site, waLink } from "@/lib/site";

const c = expPages.contact;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/contact" } };

const ways = [
  { brand: "whatsapp" as const, icon: null, label: "WhatsApp", value: site.phone, href: waLink("Hi Xane Experiences, I'd like to talk about my property."), lead: true },
  { brand: null, icon: Phone, label: "Call", value: site.phone, href: site.phoneHref },
  { brand: null, icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { brand: "google-maps" as const, icon: MapPin, label: "Office (Google Maps)", value: `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}`, href: site.mapsUrl },
];

export default function Page() {
  return (
    <ExpShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <div className="grid gap-12 border-t border-pine/10 pt-16 lg:grid-cols-[0.85fr_1.15fr]">
        <ul className="grid min-w-0 content-start gap-4">
          {ways.map((w) => (
            <li key={w.label}>
              <a
                href={w.href}
                className={`group flex min-h-20 items-center gap-4 rounded-2xl border p-5 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-28px_rgb(23_43_34/0.35)] sm:p-6 ${w.lead ? "border-pine bg-pine text-snow" : "border-pine/10 bg-linen text-pine hover:border-copper/40"}`}
              >
                <span className={`flex size-12 shrink-0 items-center justify-center rounded-full ${w.lead ? "bg-snow/12" : "bg-pine/5"}`}>
                  {w.brand ? (
                    <BrandIcon brand={w.brand} size={20} />
                  ) : (
                    w.icon && <w.icon aria-hidden="true" className="size-5 text-copper-deep" />
                  )}
                </span>
                <span className="min-w-0">
                  <span className={`block text-[0.68rem] uppercase tracking-[0.28em] ${w.lead ? "text-snow/70" : "text-copper-deep"}`}>{w.label}</span>
                  <span className="mt-1 block font-serif text-lg [overflow-wrap:anywhere] sm:text-xl">{w.value}</span>
                </span>
                <span aria-hidden="true" className="ml-auto transition-transform group-hover:translate-x-1">→</span>
              </a>
            </li>
          ))}
        </ul>
        <section aria-labelledby="form-h" className="self-start rounded-[2rem] border border-pine/10 bg-white/70 p-6 shadow-[0_40px_80px_-50px_rgb(31_58_46/0.45)] backdrop-blur-xl sm:p-10">
          <h2 id="form-h" className="mb-8 text-balance font-serif text-3xl font-light text-pine">{expPages.partner.h1}</h2>
          <Suspense fallback={<div className="min-h-[36rem]" />}>
            <PartnerForm />
          </Suspense>
        </section>
      </div>
    </ExpShell>
  );
}
