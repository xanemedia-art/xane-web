import type { MockKind } from "./media-groups";

/**
 * Hero visual for each industry and location page.
 * Hospitality/Himalayan locations use clean real client photos; non-hospitality
 * industries and regions use matching studio imagery (never leaking a villa photo
 * onto Retail, Real Estate, or Utah pages).
 */
export const industryVisual: Record<string, { mock: MockKind; image: string; alt: string }> = {
  hospitality: { mock: "photo", image: "/images/clients/kriday-exterior.jpg", alt: "Kriday Villa in Manali, a Xane client" },
  retail: { mock: "photo", image: "/images/services/ecommerce-detail.jpg", alt: "Packing an online retail order beside a smartphone" },
  healthcare: { mock: "search", image: "", alt: "" },
  education: { mock: "crm", image: "", alt: "" },
  "real-estate": { mock: "photo", image: "/images/hero.jpg", alt: "Minimalist architectural concrete and glass structure in twilight" },
};

export const locationVisual: Record<string, { mock: MockKind; image: string; alt: string }> = {
  kullu: { mock: "photo", image: "/images/clients/kothi-kathkuni.jpg", alt: "Himalayan Kothi in Kais, Kullu district" },
  manali: { mock: "photo", image: "/images/clients/kriday-exterior.jpg", alt: "Kriday Villa in Jagatsukh, Manali" },
  mandi: { mock: "search", image: "", alt: "" },
  "himachal-pradesh": { mock: "photo", image: "/images/clients/kailasha-snow-aerial.jpg", alt: "Kailasha near Kasol in snow, from the air" },
  uttarakhand: { mock: "photo", image: "/images/exp-hero.jpg", alt: "Boutique mountain lodge overlooking misty valleys, similar to resorts we serve in Uttarakhand and Himachal" },
  punjab: { mock: "crm", image: "", alt: "" },
  "utah-usa": { mock: "photo", image: "/images/services/web-development-hero.jpg", alt: "Remote engineering desk running dual monitors for Utah clients" },
};
