import type { Metadata } from "next";
import ExpShell from "@/components/experiences/ExpShell";

export const metadata: Metadata = { title: 'Notes for owners.', description: 'Bookings, marketing and operations for hospitality.' };

export default function Page() {
  return (
    <ExpShell eyebrow='Insights' title='Notes for owners.' intro='Bookings, marketing and operations for hospitality.'>
      {null}
    </ExpShell>
  );
}
