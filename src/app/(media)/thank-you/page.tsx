import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";

export const metadata: Metadata = { title: 'We have your message.', description: 'We will reply on WhatsApp or email shortly.' };

export default function Page() {
  return (
    <MediaShell eyebrow='Thank you' title='We have your message.' intro='We will reply on WhatsApp or email shortly.'>
      {null}
    </MediaShell>
  );
}
