import type { Metadata } from "next";
import ExpShell, { ExpLinkGrid } from "@/components/experiences/ExpShell";
import { Cards, CloseCta, Faqs, Section } from "@/components/copy/Blocks";
import { expPages, expHome, expFaqs, expProcess } from "@/content/copy/experiences";

const c = expPages['process'];
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/process" } };

export default function Page() {
  void expFaqs; void expProcess; void Cards; void Faqs; void ExpLinkGrid;
  return (
    <ExpShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <Cards tone="exp" items={expProcess.items} numbered />
      {c.sections?.map((s) => <Section key={s.heading} tone="exp" heading={s.heading} body={s.body} />)}
      <CloseCta tone="exp" {...{ href: "/partner", label: "Request a free call", heading: expHome.close.heading, body: expHome.close.body }} />
    </ExpShell>
  );
}
