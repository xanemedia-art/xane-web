import type { Metadata } from "next";
import ExpShell from "@/components/experiences/ExpShell";
import { ExpHead, ExpPhoto } from "@/components/experiences/ExpKit";
import Reveal from "@/components/experiences/ExpReveal";
import { CloseCta } from "@/components/experiences/ExpBlocks";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { expFaqs, expHome, expPages, expProcess } from "@/content/copy/experiences";
import { expPageImage } from "@/content/exp-visuals";

const c = expPages.process;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/process" } };

export default function Page() {
  return (
    <ExpShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub} aside={<ExpPhoto {...expPageImage.process} priority />}>
      <section aria-labelledby="steps-h" className="grid gap-12 border-t border-pine/10 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ExpHead id="steps-h" heading={expProcess.heading} body={expHome.process.body} />
        </div>
        <ol className="relative grid gap-12 before:absolute before:bottom-4 before:left-[1.4rem] before:top-4 before:w-px before:bg-pine/15">
          {expProcess.items.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.05}>
                <div className="relative flex gap-6 sm:gap-8">
                  <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full border border-copper/40 bg-snow font-serif text-2xl font-light italic text-copper">{i + 1}</span>
                  <div className="pt-1">
                    <h3 className="font-serif text-3xl font-light text-pine">{s.title}</h3>
                    <p className="mt-3 max-w-xl text-lg font-light leading-relaxed text-ink-soft">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq-h" className="grid gap-12 border-t border-pine/10 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <ExpHead id="faq-h" heading="Questions owners ask" />
        <Accordion className="w-full">
          {expFaqs.map((f) => (
            <AccordionItem key={f.q} value={f.q} className="border-pine/10">
              <AccordionTrigger className="min-h-14 text-left font-serif text-xl text-pine hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="max-w-2xl text-base font-light leading-relaxed text-ink-soft">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <CloseCta tone="exp" href="/partner" label={expHome.primary} heading={expHome.close.heading} body={expHome.close.body} />
    </ExpShell>
  );
}
