import type { Metadata } from "next";
import ExpShell, { ExpLinkGrid } from "@/components/experiences/ExpShell";
import { experiencesAudiences } from "@/content/sitemap";
export const metadata: Metadata = { title: 'Built for hospitality.', description: 'Boutique hotels, resorts, homestays and restaurants.' };

export default function Page() {
  return (
    <ExpShell eyebrow='Who we work with' title='Built for hospitality.' intro='Boutique hotels, resorts, homestays and restaurants.'>
      {<ExpLinkGrid items={experiencesAudiences} base="/for" />}
    </ExpShell>
  );
}
