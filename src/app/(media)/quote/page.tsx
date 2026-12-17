import type { Metadata } from "next";
import MediaShell from "@/components/media/MediaShell";
import QuoteForm from "@/components/QuoteForm";
export const metadata: Metadata = { title: 'Tell us what you need.', description: 'A few answers and we come back with a written plan and price.' };

export default function Page() {
  return (
    <MediaShell eyebrow='Get a quote' title='Tell us what you need.' intro='A few answers and we come back with a written plan and price.'>
      {<QuoteForm />}
    </MediaShell>
  );
}
