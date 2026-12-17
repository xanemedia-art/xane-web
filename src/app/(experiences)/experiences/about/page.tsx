import type { Metadata } from "next";
import ExpShell from "@/components/experiences/ExpShell";

export const metadata: Metadata = { title: 'A hospitality team from Kullu.', description: 'Part of Xane Media, focused on hotels, resorts and restaurants.' };

export default function Page() {
  return (
    <ExpShell eyebrow='About' title='A hospitality team from Kullu.' intro='Part of Xane Media, focused on hotels, resorts and restaurants.'>
      {null}
    </ExpShell>
  );
}
