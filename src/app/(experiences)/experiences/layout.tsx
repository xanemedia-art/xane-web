import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { expHomeKeywords, geoMetaTags, robotsMeta } from "@/lib/seo";
import "../../globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://experiences.xanemedia.consulting"),
  title: {
    default: "Xane Experiences | Hotel, resort and restaurant management in Himachal & Uttarakhand",
    template: "%s | Xane Experiences",
  },
  description:
    "Xane Experiences runs marketing, direct booking websites, WhatsApp automation and operations for hotels, resorts and restaurants across Kullu, Manali, Shimla, Himachal Pradesh, Uttarakhand and Punjab.",
  keywords: expHomeKeywords,
  authors: [{ name: "Xane Experiences", url: "https://experiences.xanemedia.consulting" }],
  creator: "Xane Experiences",
  publisher: "Xane Media",
  category: "Hospitality Management & Marketing",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Xane Experiences",
    url: "https://experiences.xanemedia.consulting",
    title: "Xane Experiences | Hotel, resort & restaurant management",
    description: "360° management, marketing, direct bookings and automation for property owners.",
    images: [{ url: "/images/exp-hero.jpg", width: 1408, height: 792, alt: "Xane Experiences — Himalayan hospitality management" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Xane Experiences | Hotel & restaurant management",
    description: "Marketing, direct bookings and operations for owners across Himachal, Uttarakhand & Punjab.",
    images: ["/images/exp-hero.jpg"],
  },
  other: geoMetaTags,
  robots: robotsMeta,
};

export const viewport: Viewport = { themeColor: "#f6f3ee", colorScheme: "light" };

export default function ExperiencesLayout({ children }: LayoutProps<"/experiences">) {
  return (
    <html
      lang="en"
      data-site="experiences"
      className={`${instrumentSerif.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden bg-snow font-[family-name:var(--font-manrope)] text-pine">
        {children}
      </body>
    </html>
  );
}
