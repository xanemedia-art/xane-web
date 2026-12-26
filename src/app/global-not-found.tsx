import "./globals.css";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import Logo from "@/components/Logo";
import { site } from "@/lib/site";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["800"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist.",
  robots: { index: false },
};

/** Shown for any URL that matches no page on either site. */
export default function GlobalNotFound() {
  return (
    <html lang="en" data-site="media" className={`${bricolage.variable} ${geist.variable} antialiased`}>
      <body className="flex min-h-screen items-center bg-void font-sans text-paper">
        <main className="mx-auto w-full max-w-3xl px-6 py-24">
          <Logo className="h-14" />
          <h1 className="mt-12 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-[1.02]">This page is not here</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel">
            The link may be old, or the page moved when the sites were rebuilt.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={site.mediaUrl} className="inline-flex min-h-12 items-center rounded-full bg-signal px-6 font-semibold text-void hover:bg-signal-hover">Go to Xane Media</a>
            <a href={site.experiencesUrl} className="inline-flex min-h-12 items-center rounded-full border border-line px-6 hover:border-paper/40">Go to Xane Experiences</a>
          </div>
        </main>
      </body>
    </html>
  );
}
