import Link from "next/link";
import MediaShell from "@/components/media/MediaShell";
import { mediaMicro } from "@/content/copy/media-pages";

export default function NotFound() {
  return (
    <MediaShell eyebrow="404" title={mediaMicro.notFoundH1} intro={mediaMicro.notFoundBody}>
      <div className="flex flex-wrap gap-3 border-t border-line pt-12">
        <Link href="/" className="inline-flex min-h-12 items-center rounded-full bg-signal px-6 font-semibold text-void hover:bg-signal-hover">Go to the home page</Link>
        <Link href="/services" className="inline-flex min-h-12 items-center rounded-full border border-line px-6 hover:border-paper/40">See our services</Link>
        <Link href="/quote" className="inline-flex min-h-12 items-center rounded-full border border-line px-6 hover:border-paper/40">Get a custom quote</Link>
      </div>
    </MediaShell>
  );
}
