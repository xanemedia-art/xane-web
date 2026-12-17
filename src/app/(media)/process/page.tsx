import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";

export const metadata: Metadata = { title: 'From first call to live system.', description: 'Free call, custom quote, build, launch and support.' };

export default function Page() {
  return (
    <MediaShell eyebrow='Process' title='From first call to live system.' intro='Free call, custom quote, build, launch and support.'>
      {null}
    </MediaShell>
  );
}
