import type { Metadata } from "next";
import ExpLegal from "@/components/experiences/ExpLegal";
import { terms } from "@/content/copy/legal";

export const metadata: Metadata = { title: terms.title, description: terms.intro, alternates: { canonical: "/terms" } };

export default function Page() {
  return <ExpLegal doc={terms} />;
}
