import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import MediaShell from "@/components/media/MediaShell";
import { mediaPages } from "@/content/copy/media-pages";

const c = mediaPages["thank-you"];
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, robots: { index: false } };

export default function Page() {
  return (
    <MediaShell eyebrow={c.eyebrow} title={c.h1} intro={c.sub} aside={
      <span className="mx-auto flex size-28 items-center justify-center rounded-full bg-signal text-white shadow-[0_0_80px_rgb(255_46_46/0.45)]">
        <Check className="size-14" aria-hidden="true" />
      </span>
    }>
      <div className="flex flex-wrap gap-3 border-t border-line pt-12">
        <Link href="/services" className="inline-flex min-h-12 items-center rounded-full border border-line px-6 hover:border-paper/40">See our services</Link>
        <Link href="/work" className="inline-flex min-h-12 items-center rounded-full border border-line px-6 hover:border-paper/40">See our clients</Link>
      </div>
    </MediaShell>
  );
}
