import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";

export const metadata: Metadata = { title: 'Refund policy', description: 'How payments and refunds work.' };

export default function Page() {
  return (
    <MediaShell eyebrow='Legal' title='Refund policy' intro='How payments and refunds work.'>
      {null}
    </MediaShell>
  );
}
