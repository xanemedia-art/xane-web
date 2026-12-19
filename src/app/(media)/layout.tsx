import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono, Unbounded } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import { robotsMeta } from "@/lib/seo";
import "../globals.css";

const unbounded = Unbounded({ variable: "--font-unbounded", subsets: ["latin"], weight: ["400", "600", "800"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://xanemedia.consulting"),
  title: {
    default: "Xane Media | Web development, CRMs and automation in Kullu",
    template: "%s | Xane Media",
  },
  description:
    "Xane Media builds websites, CRMs, databases and automation for growing businesses, from Kullu, Himachal Pradesh. Every project starts with a custom quote.",
  openGraph: {
    type: "website",
    url: "https://xanemedia.consulting",
    siteName: "Xane Media",
    title: "Xane Media | We build the systems your business runs on",
    description: "Websites, CRMs, databases and automation, engineered in Kullu.",
    images: [{ url: "/images/og.jpg", width: 1104, height: 580 }],
  },
  alternates: { canonical: "/" },
  robots: robotsMeta,
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-site="media" className={`${unbounded.variable} ${geist.variable} ${jetbrains.variable} antialiased`}>
      <body className="min-h-screen overflow-x-hidden bg-void font-sans text-paper">
        <SmoothScroll />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
