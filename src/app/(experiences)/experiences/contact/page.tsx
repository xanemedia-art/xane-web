import type { Metadata } from "next";
import ExpShell from "@/components/experiences/ExpShell";

export const metadata: Metadata = { title: 'Talk to us.', description: 'WhatsApp, call or email.' };

export default function Page() {
  return (
    <ExpShell eyebrow='Contact' title='Talk to us.' intro='WhatsApp, call or email.'>
      {null}
    </ExpShell>
  );
}
