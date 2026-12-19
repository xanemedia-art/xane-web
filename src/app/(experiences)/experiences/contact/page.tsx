import type { Metadata } from "next";
import ExpShell, { ExpLinkGrid } from "@/components/experiences/ExpShell";
import { Cards, CloseCta, Faqs, Section } from "@/components/copy/Blocks";
import { expPages, expHome, expFaqs, expProcess } from "@/content/copy/experiences";
import { site, waLink } from "@/lib/site";
const c = expPages['contact'];
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/contact" } };

export default function Page() {
  void expFaqs; void expProcess; void Cards; void Faqs; void ExpLinkGrid;
  return (
    <ExpShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <ul className="grid gap-3 text-lg">
        <li><a href={waLink("Hi Xane Experiences, I'd like to talk about my property.")} className="text-copper-deep hover:text-pine">WhatsApp · {site.phone}</a></li>
        <li><a href={site.phoneHref} className="text-copper-deep hover:text-pine">Call · {site.phone}</a></li>
        <li><a href={`mailto:${site.email}`} className="text-copper-deep hover:text-pine">Email · {site.email}</a></li>
        <li><a href={site.mapsUrl} className="text-copper-deep hover:text-pine">{site.address.street}, {site.address.city}, {site.address.region} {site.address.postal} ↗</a></li>
      </ul>
      {c.sections?.map((s) => <Section key={s.heading} tone="exp" heading={s.heading} body={s.body} />)}
      <CloseCta tone="exp" {...{ href: "/partner", label: "Request a free call", heading: expHome.close.heading, body: expHome.close.body }} />
    </ExpShell>
  );
}
