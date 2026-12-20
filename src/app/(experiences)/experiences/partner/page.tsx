import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import ExpHeader from "@/components/experiences/ExpHeader";
import { ExpFooter } from "@/components/experiences/ExpShell";
import { ExpContainer } from "@/components/experiences/ExpKit";
import PartnerForm from "@/components/experiences/PartnerForm";
import { expPages, expProcess } from "@/content/copy/experiences";
import { site, waLink } from "@/lib/site";

const c = expPages.partner;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/partner" } };

export default function Page() {
  return (
    <>
      <ExpHeader />
      <main>
        <ExpContainer className="grid gap-14 pb-24 pt-14 sm:pt-20 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h1 className="rise text-balance font-serif text-[clamp(2.5rem,5vw,4.4rem)] font-light leading-[1.03] text-pine">{c.h1}</h1>
            <p className="rise mt-6 max-w-md text-lg font-light leading-relaxed text-ink-soft" style={{ animationDelay: "0.1s" }}>{c.sub}</p>
            <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[1.75rem]">
              <Image src="/images/clients/kriday-exterior.jpg" alt="Kriday Villa in Manali, a property we work with" fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
            </div>
            <h2 className="mt-10 text-[0.7rem] uppercase tracking-[0.28em] text-copper-deep">What happens next</h2>
            <ol className="mt-4 grid gap-4">
              {expProcess.items.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="font-serif text-2xl font-light italic text-copper">{i + 1}</span>
                  <span>
                    <span className="block text-pine">{s.title}</span>
                    <span className="block text-sm font-light text-ink-soft">{s.body}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-10 text-sm font-light text-ink-soft">
              Prefer to talk? <a href={waLink("Hi Xane Experiences, I'd like to talk about my property.")} className="text-copper-deep underline-offset-4 hover:underline">WhatsApp us</a> or call{" "}
              <a href={site.phoneHref} className="text-pine underline-offset-4 hover:underline">{site.phone}</a>.
            </p>
          </div>
          <div className="self-start rounded-[2rem] border border-pine/10 bg-white/70 p-6 shadow-[0_40px_80px_-50px_rgb(31_58_46/0.45)] backdrop-blur-xl sm:p-10">
            <Suspense fallback={<div className="min-h-[36rem]" />}>
              <PartnerForm />
            </Suspense>
          </div>
        </ExpContainer>
      </main>
      <ExpFooter />
    </>
  );
}
