/**
 * Dedicated lead image for every Xane Experiences service, group, audience and
 * company page. Crisp real client photos (Kriday Villa, Fyra Group, Himalayan Kothi)
 * are used wherever high-res originals exist; cohesive bespoke editorial photographs
 * fill every remaining slot so zero images are duplicated or mismatched.
 */
export const expServiceImage: Record<string, { src: string; alt: string }> = {
  "hotel-resort-management": {
    src: "/images/exp-operations.jpg",
    alt: "Boutique mountain hotel reception desk in cedar wood and carved slate overlooking pines",
  },
  "restaurant-management": {
    src: "/images/exp-dining.jpg",
    alt: "Candlelit boutique resort dinner table on a timber veranda overlooking the valley at dusk",
  },
  "hotel-marketing": {
    src: "/images/exp-hotel-marketing.jpg",
    alt: "Serene cedar-and-slate Himalayan hotel suite opening onto golden autumn pine ridges",
  },
  "restaurant-marketing": {
    src: "/images/exp-restaurant-marketing.jpg",
    alt: "Overhead sunlit stoneware plates of artisanal sourdough, local trout and masala chai on weathered walnut",
  },
  "booking-websites": {
    src: "/images/clients/kriday-room.jpg",
    alt: "Sunlit room with valley windows at Kriday Villa",
  },
  "hotel-automation": {
    src: "/images/exp-hotel-automation.jpg",
    alt: "Minimalist bedside walnut table with brushed-brass key fob, blank cotton welcome card and smartphone at morning check-in",
  },
  "restaurant-automation": {
    src: "/images/exp-restaurant-automation.jpg",
    alt: "Sunlit cedar café table with a walnut block card stand beside handmade stoneware coffee overlooking misty pines",
  },
  "hospitality-shoots": {
    src: "/images/clients/kriday-exterior.jpg",
    alt: "Kriday Villa in Manali under a blue sky, shot by the Xane crew",
  },
};

export const expGroupImage: Record<string, { src: string; alt: string }> = {
  Run: { src: "/images/exp-operations.jpg", alt: "Cedar and slate reception counter inside a boutique Himalayan hotel" },
  Grow: { src: "/images/exp-dining.jpg", alt: "Candlelit boutique resort dinner table on a timber veranda overlooking the valley at dusk" },
};

/** Lead photograph and the named example properties for each "who we work with" page. */
export const expAudienceVisual: Record<string, { src: string; alt: string; examples: string[] }> = {
  "boutique-hotels": { src: "/images/clients/kothi-kathkuni.jpg", alt: "The Kathkuni house of cedar and stone at Himalayan Kothi in Kais", examples: ["himalayan-kothi"] },
  resorts: { src: "/images/clients/fyra-hotel-aerial.jpg", alt: "Fyra Hotel in Manali, lit up at night, from the air", examples: ["kailasha", "fyra-group"] },
  "homestays-villas": { src: "/images/clients/kriday-room.jpg", alt: "Sunlit room with valley windows at Kriday Villa", examples: ["the-aangan", "kriday-villa"] },
  "restaurants-cafes": { src: "/images/exp-restaurant-marketing.jpg", alt: "Artisanal café table spread photographed in warm morning window light", examples: [] },
};

/** Hero photographs for the company pages. */
export const expPageImage: Record<string, { src: string; alt: string }> = {
  about: { src: "/images/clients/kriday-exterior.jpg", alt: "Kriday Villa in Manali under a blue sky, shot by the Xane crew" },
  process: { src: "/images/exp-sanctuary.jpg", alt: "Quiet stone terrace overlooking misty Kullu Valley ridges at dawn" },
};
