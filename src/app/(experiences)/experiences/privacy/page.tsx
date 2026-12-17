import type { Metadata } from "next";
import ExpShell from "@/components/experiences/ExpShell";

export const metadata: Metadata = { title: 'Privacy policy', description: 'How we handle your information.' };

export default function Page() {
  return (
    <ExpShell eyebrow='Legal' title='Privacy policy' intro='How we handle your information.'>
      {null}
    </ExpShell>
  );
}
