import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";

export const metadata: Metadata = { title: 'Terms of service', description: 'The terms for working with Xane Media.' };

export default function Page() {
  return (
    <MediaShell eyebrow='Legal' title='Terms of service' intro='The terms for working with Xane Media.'>
      {null}
    </MediaShell>
  );
}
