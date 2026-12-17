import type { Metadata } from "next";
import ExpShell from "@/components/experiences/ExpShell";

export const metadata: Metadata = { title: 'Tell us about your property.', description: 'The partner form arrives in Phase 7 with the database.' };

export default function Page() {
  return (
    <ExpShell eyebrow='Partner with us' title='Tell us about your property.' intro='The partner form arrives in Phase 7 with the database.'>
      {null}
    </ExpShell>
  );
}
