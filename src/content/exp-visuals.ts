/**
 * Lead images for Xane Experiences service, group, audience and company pages.
 * Crisp real client photos (Kriday Villa, Fyra Group, Himalayan Kothi) are used
 * wherever clean high-res originals exist; caption-free editorial placeholders
 * cover dining/operations slots where only low-res or captioned Instagram shots
 * were available.
 */
export const expServiceImage: Record<string, { src: string; alt: string }> = {
  "hotel-resort-management": { src: "/images/exp-operations.jpg", alt: "Boutique mountain hotel reception desk in cedar wood and carved slate overlooking pines" },
  "restaurant-management": { src: "/images/exp-dining.jpg", alt: "Candlelit boutique resort dinner table on a timber veranda overlooking the valley at dusk" },
  "hotel-marketing": { src: "/images/clients/kriday-attic.jpg", alt: "Timber attic room at Kriday Villa, shot by the Xane crew" },
  "restaurant-marketing": { src: "/images/clients/kriday-chai.jpg", alt: "Two cups of chai at Kriday Villa" },
  "booking-websites": { src: "/images/clients/kriday-room.jpg", alt: "Sunlit room with valley windows at Kriday Villa" },
  "hotel-automation": { src: "/images/exp-sanctuary.jpg", alt: "Private Himalayan villa terrace at dawn with a copper kettle of chai and wool shawl" },
  "restaurant-automation": { src: "/images/exp-dining.jpg", alt: "Evening dining table set on a deodar-timber veranda at dusk" },
  "hospitality-shoots": { src: "/images/clients/kriday-exterior.jpg", alt: "Kriday Villa in Manali under a blue sky, shot by the Xane crew" },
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
  "restaurants-cafes": { src: "/images/exp-dining.jpg", alt: "Candlelit veranda dining table overlooking the Himalayan valley at dusk", examples: [] },
};

/** Hero photographs for the company pages. */
export const expPageImage: Record<string, { src: string; alt: string }> = {
  about: { src: "/images/clients/kriday-exterior.jpg", alt: "Kriday Villa in Manali under a blue sky, shot by the Xane crew" },
  process: { src: "/images/exp-sanctuary.jpg", alt: "Quiet stone terrace overlooking misty Kullu Valley ridges at dawn" },
};
