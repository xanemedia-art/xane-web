import type { Metadata } from "next";
import ExpLegal from "@/components/experiences/ExpLegal";
import { privacy } from "@/content/copy/legal";

export const metadata: Metadata = { title: privacy.title, description: privacy.intro, alternates: { canonical: "/privacy" } };

export default function Page() {
  return <ExpLegal doc={privacy} />;
}
