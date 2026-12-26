import type { ScreenKind } from "./media-groups";

/** Opening visual for each industry and location page: a real client photograph, or a screen. */
type Visual = { screen: ScreenKind } | { image: string; alt: string };

export const industryVisual: Record<string, Visual> = {
  hospitality: { image: "/images/clients/kriday-exterior.jpg", alt: "Kriday Villa in Manali, a Xane client" },
  retail: { screen: "shop" },
  healthcare: { screen: "search" },
  education: { screen: "landing" },
  "real-estate": { screen: "crm" },
};

export const locationVisual: Record<string, Visual> = {
  kullu: { image: "/images/clients/kothi-kathkuni.jpg", alt: "Himalayan Kothi in Kais, Kullu district" },
  manali: { image: "/images/clients/kriday-exterior.jpg", alt: "Kriday Villa in Jagatsukh, Manali" },
  mandi: { screen: "search" },
  "himachal-pradesh": { image: "/images/clients/fyra-snow-inn-night.jpg", alt: "Ashapuri Snow Inn in Manali lit up at night, part of Fyra Group" },
  uttarakhand: { screen: "website" },
  punjab: { screen: "crm" },
  "utah-usa": { screen: "app" },
};
