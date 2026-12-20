import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono, Space_Grotesk, Unbounded } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import { geoMetaTags, mediaHomeKeywords, robotsMeta } from "@/lib/seo";
import "../globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["600", "800"],
});
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://xanemedia.consulting"),
  title: {
    default: "Xane Media | Web development, CRMs and WhatsApp automation in Himachal, Punjab & Uttarakhand",
    template: "%s | Xane Media",
  },
  description:
    "Xane Media builds fast websites, custom CRMs, WhatsApp automation, social media, local SEO and brand shoots for businesses across Himachal Pradesh (Kullu, Manali, Shimla), Uttarakhand (Dehradun, Rishikesh) and Punjab (Chandigarh, Ludhiana).",
  keywords: mediaHomeKeywords,
  authors: [{ name: "Xane Media", url: "https://xanemedia.consulting" }],
  creator: "Xane Media",
  publisher: "Xane Media",
  category: "Digital Agency & Software Development",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://xanemedia.consulting",
    siteName: "Xane Media",
    title: "Xane Media | Websites, CRMs, WhatsApp Automation & Brand Shoots",
    description:
      "Built in Kullu for businesses across Himachal Pradesh, Uttarakhand, Punjab and Utah.",
    images: [{ url: "/images/og.jpg", width: 1104, height: 580, alt: "Xane Media — Web development, CRMs and automation" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Xane Media | Web development, CRMs & WhatsApp automation",
    description: "Serving Himachal Pradesh, Uttarakhand, Punjab and Utah from Kullu.",
    images: ["/images/og.jpg"],
  },
  alternates: { canonical: "/" },
  other: geoMetaTags,
  robots: robotsMeta,
};

export const viewport: Viewport = {
  themeColor: "#060607",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-site="media"
      className={`${spaceGrotesk.variable} ${unbounded.variable} ${geist.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden bg-void font-sans text-paper">
        <SmoothScroll />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
