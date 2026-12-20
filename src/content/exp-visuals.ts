/** Real client photographs used as the lead picture on each Experiences service page. */
export const expServiceImage: Record<string, { src: string; alt: string }> = {
  "hotel-resort-management": { src: "/images/clients/fyra-hotel-aerial.jpg", alt: "Fyra Hotel in Manali, lit up at night, from the air" },
  "restaurant-management": { src: "/images/clients/kailasha-night-dining.jpg", alt: "Evening dining under heaters at Kailasha near Kasol" },
  "hotel-marketing": { src: "/images/clients/kriday-attic.jpg", alt: "Timber attic room at Kriday Villa, shot by the Xane crew" },
  "restaurant-marketing": { src: "/images/clients/kriday-chai.jpg", alt: "Two cups of chai at Kriday Villa" },
  "booking-websites": { src: "/images/clients/kriday-room.jpg", alt: "Sunlit room with valley windows at Kriday Villa" },
  "hotel-automation": { src: "/images/clients/kothi-deck.jpg", alt: "The deck at Himalayan Kothi in Kais" },
  "restaurant-automation": { src: "/images/clients/kailasha-riverside-dinner.jpg", alt: "Riverside dinner setting at Kailasha" },
  "hospitality-shoots": { src: "/images/clients/kriday-exterior.jpg", alt: "Kriday Villa in Manali under a blue sky, shot by the Xane crew" },
};

export const expGroupImage: Record<string, { src: string; alt: string }> = {
  Run: { src: "/images/clients/fyra-snow-inn-night.jpg", alt: "Fyra Ashapuri Snow Inn at night" },
  Grow: { src: "/images/clients/kriday-exterior.jpg", alt: "Kriday Villa in Manali" },
};

/** Lead photograph and the named example properties for each "who we work with" page. */
export const expAudienceVisual: Record<string, { src: string; alt: string; examples: string[] }> = {
  "boutique-hotels": { src: "/images/clients/kothi-kathkuni.jpg", alt: "The Kathkuni house of cedar and stone at Himalayan Kothi in Kais", examples: ["himalayan-kothi"] },
  resorts: { src: "/images/clients/fyra-hotel-aerial.jpg", alt: "Fyra Hotel in Manali, lit up at night, from the air", examples: ["kailasha", "fyra-group"] },
  "homestays-villas": { src: "/images/clients/kriday-room.jpg", alt: "Sunlit room with valley windows at Kriday Villa", examples: ["the-aangan", "kriday-villa"] },
  "restaurants-cafes": { src: "/images/clients/kriday-chai.jpg", alt: "Two cups of chai at Kriday Villa", examples: [] },
};

/** Hero photographs for the company pages. */
export const expPageImage: Record<string, { src: string; alt: string }> = {
  about: { src: "/images/clients/kriday-exterior.jpg", alt: "Kriday Villa in Manali under a blue sky, shot by the Xane crew" },
  process: { src: "/images/clients/kriday-attic.jpg", alt: "Timber attic room at Kriday Villa, shot by the Xane crew" },
};
