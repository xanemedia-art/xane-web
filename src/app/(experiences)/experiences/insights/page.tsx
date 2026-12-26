import type { Metadata } from "next";
import ExpShell from "@/components/experiences/ExpShell";
import { CloseCta } from "@/components/experiences/ExpBlocks";
import { expHome, expPages } from "@/content/copy/experiences";
import { waLink } from "@/lib/site";

const c = expPages.insights;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/insights" } };

/** Empty state until the first notes are added from the admin panel (Phase 7). */
export default function Page() {
  return (
    <ExpShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub}>
      <section className="border-t border-pine/10 py-16">
        <div className="relative max-w-2xl overflow-hidden rounded-[2rem] border border-pine/10 bg-white p-8 sm:p-12">
          <svg aria-hidden="true" viewBox="0 0 600 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full text-pine/[0.06]">
            <path d="M0,120 L0,80 L90,30 L160,70 L250,15 L330,65 L420,25 L510,75 L600,40 L600,120 Z" fill="currentColor" />
          </svg>
          <div className="relative">
            <h2 className="font-serif text-3xl font-light text-pine">No notes published yet</h2>
            <p className="mt-4 text-lg font-light leading-relaxed text-ink-soft">
              Have a question about bookings, OTAs or your Google profile? Ask it on WhatsApp and we may answer it here.
            </p>
            <a href={waLink("Hi Xane Experiences, I have a question for your insights page:")} className="mt-8 inline-flex min-h-14 items-center rounded-full border border-pine/20 px-8 text-[0.78rem] uppercase tracking-[0.2em] text-pine transition-colors hover:border-pine/40 hover:bg-pine/5">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
      <CloseCta tone="exp" href="/partner" label={expHome.primary} heading={expHome.close.heading} body={expHome.close.body} />
    </ExpShell>
  );
}
