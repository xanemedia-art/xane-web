import type { Metadata } from "next";
import ExpShell from "@/components/experiences/ExpShell";

export const metadata: Metadata = { title: 'Terms of service', description: 'The terms for working with Xane Experiences.' };

export default function Page() {
  return (
    <ExpShell eyebrow='Legal' title='Terms of service' intro='The terms for working with Xane Experiences.'>
      {null}
    </ExpShell>
  );
}
