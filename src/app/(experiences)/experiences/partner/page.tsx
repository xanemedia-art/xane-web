import type { Metadata } from "next";
import ExpShell, { ExpLinkGrid } from "@/components/experiences/ExpShell";
import { Cards, Faqs, Section } from "@/components/copy/Blocks";
import { expPages, expFaqs, expProcess } from "@/content/copy/experiences";
import { site, waLink } from "@/lib/site";
const c = expPages['partner'];
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/partner" } };

export default function Page() {
  void expFaqs; void expProcess; void Cards; void Faqs; void ExpLinkGrid;
  return (
    <ExpShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <ul className="grid gap-3 text-lg">
        <li><a href={waLink("Hi Xane Experiences, I'd like to talk about my property.")} className="text-copper-deep hover:text-pine">WhatsApp · {site.phone}</a></li>
        <li><a href={`mailto:${site.email}`} className="text-copper-deep hover:text-pine">Email · {site.email}</a></li>
      </ul>
      <p className="mt-4 text-sm font-light text-ink-soft">The property form with saved enquiries arrives in Phase 7.</p>
      {c.sections?.map((s) => <Section key={s.heading} tone="exp" heading={s.heading} body={s.body} />)}

    </ExpShell>
  );
}
