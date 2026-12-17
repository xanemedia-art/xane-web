import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";

export const metadata: Metadata = { title: 'Privacy policy', description: 'How we handle your information.' };

export default function Page() {
  return (
    <MediaShell eyebrow='Legal' title='Privacy policy' intro='How we handle your information.'>
      {null}
    </MediaShell>
  );
}
