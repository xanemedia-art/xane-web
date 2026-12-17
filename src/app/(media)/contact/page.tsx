import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";

export const metadata: Metadata = { title: 'Talk to us.', description: 'WhatsApp, call, email or visit us in Dhalpur, Kullu.' };

export default function Page() {
  return (
    <MediaShell eyebrow='Contact' title='Talk to us.' intro='WhatsApp, call, email or visit us in Dhalpur, Kullu.'>
      {null}
    </MediaShell>
  );
}
