import type { MockKind } from "./media-groups";

/** Hero visual for each industry and location page: a real photo where one fits, else a live UI preview. */
export const industryVisual: Record<string, { mock: MockKind; image: string; alt: string }> = {
  hospitality: { mock: "photo", image: "/images/clients/kriday-exterior.jpg", alt: "Kriday Villa in Manali, a Xane client" },
  retail: { mock: "browser", image: "", alt: "" },
  healthcare: { mock: "search", image: "", alt: "" },
  education: { mock: "crm", image: "", alt: "" },
  "real-estate": { mock: "browser", image: "", alt: "" },
};

export const locationVisual: Record<string, { mock: MockKind; image: string; alt: string }> = {
  kullu: { mock: "photo", image: "/images/clients/kothi-kathkuni.jpg", alt: "Himalayan Kothi in Kais, Kullu district" },
  manali: { mock: "photo", image: "/images/clients/kriday-exterior.jpg", alt: "Kriday Villa in Jagatsukh, Manali" },
  mandi: { mock: "search", image: "", alt: "" },
  "himachal-pradesh": { mock: "photo", image: "/images/clients/kailasha-snow-aerial.jpg", alt: "Kailasha near Kasol in snow, from the air" },
  punjab: { mock: "crm", image: "", alt: "" },
  "utah-usa": { mock: "browser", image: "", alt: "" },
};
