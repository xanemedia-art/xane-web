import type { Metadata } from "next";
import ExpShell, { ExpLinkGrid } from "@/components/experiences/ExpShell";
import { experiencesServices } from "@/content/sitemap";
export const metadata: Metadata = { description: 'Marketing, bookings and operations for hotels, resorts and restaurants across Himachal.' };

export default function Page() {
  return (
    <ExpShell eyebrow='For hotel, resort and restaurant owners' title='We run the business behind the stay.' intro='Marketing, bookings and operations for hotels, resorts and restaurants across Himachal.'>
      {<ExpLinkGrid items={experiencesServices} base="/services" />}
    </ExpShell>
  );
}
