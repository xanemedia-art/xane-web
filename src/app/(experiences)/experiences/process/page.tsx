import type { Metadata } from "next";
import ExpShell from "@/components/experiences/ExpShell";

export const metadata: Metadata = { title: 'Audit, plan, take over, report.', description: 'How we start running your property.' };

export default function Page() {
  return (
    <ExpShell eyebrow='How it works' title='Audit, plan, take over, report.' intro='How we start running your property.'>
      {null}
    </ExpShell>
  );
}
