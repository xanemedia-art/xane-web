import type { Metadata } from "next";
import ExpShell, { ExpLinkGrid } from "@/components/experiences/ExpShell";
import { portfolio } from "@/content/sitemap";
export const metadata: Metadata = { title: 'Properties we work with.', description: 'Resorts, boutique hotels, villas and tour partners across the valley.' };

export default function Page() {
  return (
    <ExpShell eyebrow='Portfolio' title='Properties we work with.' intro='Resorts, boutique hotels, villas and tour partners across the valley.'>
      {<ExpLinkGrid items={portfolio} base="/portfolio" />}
    </ExpShell>
  );
}
