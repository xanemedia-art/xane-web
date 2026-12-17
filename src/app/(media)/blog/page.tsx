import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";

export const metadata: Metadata = { title: 'Notes on websites, CRMs and growth.', description: 'Practical guides for business owners.' };

export default function Page() {
  return (
    <MediaShell eyebrow='Blog' title='Notes on websites, CRMs and growth.' intro='Practical guides for business owners.'>
      {null}
    </MediaShell>
  );
}
