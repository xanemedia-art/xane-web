/**
 * Every routable page of both sites. Pages and menus read from here, so adding
 * a service or a portfolio property is one entry. Full copy arrives in Phase 2.
 */

export type Entry = { slug: string; title: string; summary: string };

export const mediaServices: Entry[] = [
  { slug: "web-development", title: "Web development", summary: "Fast, search-ready business websites." },
  { slug: "ecommerce-websites", title: "E-commerce websites", summary: "Online shops with payments and orders." },
  { slug: "landing-pages", title: "Landing pages for ads", summary: "Pages built to turn ad clicks into leads." },
  { slug: "website-maintenance-hosting", title: "Website maintenance & hosting", summary: "Hosting, updates, backups and fixes." },
  { slug: "crm-development", title: "CRM development", summary: "One place for leads, customers and follow-ups." },
  { slug: "database-management", title: "Database management", summary: "Clean, structured data your team can trust." },
  { slug: "custom-apps", title: "Custom apps", summary: "Web and mobile apps built around how you work." },
  { slug: "business-automation", title: "Business automation", summary: "WhatsApp, lead and workflow automation." },
  { slug: "consulting", title: "Consulting", summary: "Digital and growth strategy, plainly explained." },
  { slug: "seo-google-business-profile", title: "SEO & Google Business Profile", summary: "Get found on Google, Maps and AI search." },
  { slug: "performance-marketing", title: "Performance marketing", summary: "Meta ads and lead generation." },
  { slug: "social-media", title: "Social media", summary: "Content and community that grows." },
  { slug: "brand-production", title: "Brand photo & video", summary: "Shoots, reels and brand films." },
  { slug: "branding-logo-design", title: "Branding & logo design", summary: "Identity that looks like you." },
];

export const mediaIndustries: Entry[] = [
  { slug: "hospitality", title: "Hospitality", summary: "Hotels, resorts, homestays and restaurants." },
  { slug: "retail", title: "Retail", summary: "Shops and brands selling online and offline." },
  { slug: "healthcare", title: "Healthcare & clinics", summary: "Clinics and practitioners." },
  { slug: "education", title: "Education", summary: "Schools, coaching and training centres." },
  { slug: "real-estate", title: "Real estate", summary: "Developers, agents and property managers." },
];

export const mediaLocations: Entry[] = [
  { slug: "kullu", title: "Kullu", summary: "Our home base." },
  { slug: "manali", title: "Manali", summary: "Hotels, cafés and local brands." },
  { slug: "mandi", title: "Mandi", summary: "Businesses across Mandi district." },
  { slug: "himachal-pradesh", title: "Himachal Pradesh", summary: "Across Shimla, Dharamshala, Solan and the hills." },
  { slug: "uttarakhand", title: "Uttarakhand", summary: "Dehradun, Rishikesh, Haridwar, Mussoorie and Nainital." },
  { slug: "punjab", title: "Punjab", summary: "Chandigarh, Mohali, Ludhiana, Amritsar and Jalandhar." },
  { slug: "utah-usa", title: "Utah, USA", summary: "Websites, apps and CRMs for US businesses." },
];

export const experiencesServices: Entry[] = [
  { slug: "hotel-resort-management", title: "Hotel & resort management", summary: "360° management: marketing, bookings and operations." },
  { slug: "restaurant-management", title: "Restaurant management", summary: "Running restaurants and cafés end to end." },
  { slug: "hotel-marketing", title: "Hotel marketing", summary: "Social, Google and OTA listings that fill rooms." },
  { slug: "restaurant-marketing", title: "Restaurant marketing", summary: "Get found, get booked, get reviewed." },
  { slug: "booking-websites", title: "Booking websites", summary: "Direct bookings without OTA commission." },
  { slug: "hotel-automation", title: "Hotel automation", summary: "WhatsApp check-in, reviews and follow-ups." },
  { slug: "restaurant-automation", title: "Restaurant automation", summary: "QR menus, orders and reservations." },
  { slug: "hospitality-shoots", title: "Hospitality shoots", summary: "Photo, video and drone for properties." },
];

export const experiencesAudiences: Entry[] = [
  { slug: "boutique-hotels", title: "Boutique hotels", summary: "Small hotels with a story." },
  { slug: "resorts", title: "Resorts", summary: "Larger properties and multi-property groups." },
  { slug: "homestays-villas", title: "Homestays & villas", summary: "Private villas and family-run stays." },
  { slug: "restaurants-cafes", title: "Restaurants & cafés", summary: "Dining rooms, cafés and bakeries." },
];

export const portfolio: (Entry & { location: string; image: string; gallery: string[]; instagram?: string; website?: string })[] = [
  { slug: "kailasha", title: "Kailasha, The Himalayan Village", location: "Parvati Valley, near Kasol", summary: "Boutique heritage resort by the river.", image: "/images/clients/kailasha-snow-aerial.jpg", gallery: ["/images/clients/kailasha-snow-aerial.jpg", "/images/clients/kailasha-night-dining.jpg", "/images/clients/kailasha-riverside-dinner.jpg"], instagram: "https://www.instagram.com/kailasha_thehimalayanvillage/" },
  { slug: "fyra-group", title: "Fyra Group", location: "Manali", summary: "Three properties: Fyra Hotel, Aashiyana The Ghar, Ashapuri Snow Inn.", image: "/images/clients/fyra-snow-inn-night.jpg", gallery: ["/images/clients/fyra-snow-inn-night.jpg", "/images/clients/fyra-hotel-aerial.jpg"], website: "https://fyragroup.in/" },
  { slug: "himalayan-kothi", title: "Himalayan Kothi", location: "Kais, between Kullu and Manali", summary: "Kathkuni boutique stay in cedar and stone.", image: "/images/clients/kothi-kathkuni.jpg", gallery: ["/images/clients/kothi-kathkuni.jpg", "/images/clients/kothi-glasshouse.jpg", "/images/clients/kothi-deck.jpg"], instagram: "https://www.instagram.com/himalayan_kothi/", website: "https://himalayankothi.com/" },
  { slug: "kriday-villa", title: "Kriday Villa", location: "Jagatsukh, Manali", summary: "Riverside boutique villa.", image: "/images/clients/kriday-exterior.jpg", gallery: ["/images/clients/kriday-exterior.jpg", "/images/clients/kriday-attic.jpg", "/images/clients/kriday-room.jpg", "/images/clients/kriday-chai.jpg"], instagram: "https://www.instagram.com/kriday_villa/" },
  { slug: "the-aangan", title: "The Aangan", location: "Dobhi, Manali", summary: "Luxury private villa away from main Manali.", image: "/images/clients/aangan-interior.jpg", gallery: ["/images/clients/aangan-interior.jpg", "/images/clients/aangan-guests.jpg"], instagram: "https://www.instagram.com/aanganforyou/" },
  { slug: "iat-himalaya", title: "IAT Himalaya", location: "Manali, Shimla, Spiti", summary: "Adventure tour group in the Himalayas.", image: "/images/clients/iat-trek.jpg", gallery: ["/images/clients/iat-trek.jpg", "/images/clients/iat-group.jpg", "/images/clients/iat-yoga.jpg"], instagram: "https://www.instagram.com/iathimalaya/" },
];

export const find = (list: Entry[], slug: string) => list.find((e) => e.slug === slug);

/** Menu groups for the Services mega menus. Every slug must exist in its list above. */
export const mediaServiceGroups: { label: string; slugs: string[] }[] = [
  { label: "Build", slugs: ["web-development", "ecommerce-websites", "landing-pages", "website-maintenance-hosting"] },
  { label: "Systems", slugs: ["crm-development", "database-management", "custom-apps", "business-automation"] },
  { label: "Grow", slugs: ["seo-google-business-profile", "performance-marketing", "social-media", "consulting"] },
  { label: "Brand", slugs: ["brand-production", "branding-logo-design"] },
];

export const experiencesServiceGroups: { label: string; slugs: string[] }[] = [
  { label: "Run", slugs: ["hotel-resort-management", "restaurant-management", "hotel-automation", "restaurant-automation"] },
  { label: "Grow", slugs: ["hotel-marketing", "restaurant-marketing", "booking-websites", "hospitality-shoots"] },
];

export const grouped = (list: Entry[], groups: { label: string; slugs: string[] }[]) =>
  groups.map((g) => ({ label: g.label, items: g.slugs.map((s) => find(list, s)!).filter(Boolean) }));
