import type { Metadata } from "next";
import ExpShell, { ExpLinkGrid } from "@/components/experiences/ExpShell";
import { experiencesServices } from "@/content/sitemap";
export const metadata: Metadata = { title: 'What we run for owners.', description: 'Eight services, from 360° management to a single booking website.' };

export default function Page() {
  return (
    <ExpShell eyebrow='Services' title='What we run for owners.' intro='Eight services, from 360° management to a single booking website.'>
      {<ExpLinkGrid items={experiencesServices} base="/services" />}
    </ExpShell>
  );
}
