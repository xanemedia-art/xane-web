import type { Metadata, Viewport } from "next";
import { Fraunces, Jost } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import { robotsMeta } from "@/lib/seo";
import "../../globals.css";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"] });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"], weight: ["300", "400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://experiences.xanemedia.consulting"),
  title: {
    default: "Xane Experiences | Hotel, resort and restaurant management in Himachal",
    template: "%s | Xane Experiences",
  },
  description:
    "Xane Experiences runs marketing, bookings and operations for hotels, resorts and restaurants across Kullu, Manali and Himachal Pradesh.",
  openGraph: { type: "website", siteName: "Xane Experiences", url: "https://experiences.xanemedia.consulting" },
  robots: robotsMeta,
};

export const viewport: Viewport = { themeColor: "#faf8f5", colorScheme: "light" };

export default function ExperiencesLayout({ children }: LayoutProps<"/experiences">) {
  return (
    <html lang="en" data-site="experiences" className={`${fraunces.variable} ${jost.variable} antialiased`}>
      <body className="min-h-screen bg-snow font-[family-name:var(--font-jost)] text-pine">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
