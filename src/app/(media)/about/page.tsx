import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";

export const metadata: Metadata = { title: 'Born in the mountains. Built for the world.', description: 'A small team in Kullu building websites and business systems since 2020.' };

export default function Page() {
  return (
    <MediaShell eyebrow='About' title='Born in the mountains. Built for the world.' intro='A small team in Kullu building websites and business systems since 2020.'>
      {null}
    </MediaShell>
  );
}
