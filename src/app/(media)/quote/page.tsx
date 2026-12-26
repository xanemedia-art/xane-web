import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/Header";
import QuoteWizard from "@/components/media/QuoteWizard";
import { MediaFooter } from "@/components/media/MediaShell";
import { Container } from "@/components/media/Kit";
import { mediaPages, mediaProcess } from "@/content/copy/media-pages";
import { site, waLink } from "@/lib/site";

const c = mediaPages.quote;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/quote" } };

export default function Page() {
  return (
    <>
      <Header />
      <main className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-24 h-[28rem] w-[28rem] rounded-full bg-signal/10 blur-[140px]" />
        <Container className="relative grid gap-14 pb-28 pt-36 sm:pt-44 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h1 className="rise text-balance font-display text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.03] tracking-[-0.025em]">{c.h1}</h1>
            <p className="rise mt-6 max-w-md text-lg leading-relaxed text-steel" style={{ animationDelay: "0.1s" }}>{c.sub}</p>
            <h2 className="mt-12 text-sm font-medium text-paper">What happens next</h2>
            <ol className="mt-4 grid gap-4">
              {mediaProcess.items.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-signal/60 text-xs tabular-nums text-signal">{i + 1}</span>
                  <span>
                    <span className="block font-medium">{s.title}</span>
                    <span className="block text-sm text-steel">{s.body}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-10 text-sm text-steel">
              Prefer to talk?{" "}
              <a href={waLink("Hi Xane Media, I'd like a custom quote.")} className="text-signal underline-offset-4 hover:underline">WhatsApp us</a>{" "}
              or call <a href={site.phoneHref} className="text-paper underline-offset-4 hover:underline">{site.phone}</a>.
            </p>
          </div>
          <div className="glass rounded-[2rem] p-6 sm:p-10">
            <Suspense fallback={<div className="min-h-[28rem]" />}>
              <QuoteWizard />
            </Suspense>
          </div>
        </Container>
      </main>
      <MediaFooter />
    </>
  );
}
