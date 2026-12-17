import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";

export const metadata: Metadata = { title: 'Questions, answered.', description: 'Pricing, timelines, support and how we work.' };

export default function Page() {
  return (
    <MediaShell eyebrow='FAQ' title='Questions, answered.' intro='Pricing, timelines, support and how we work.'>
      {null}
    </MediaShell>
  );
}
