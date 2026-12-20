import type { Metadata } from "next";

/**
 * Search engines may index the sites only once NEXT_PUBLIC_INDEXABLE is "true"
 * (set at launch, on the real domains). Until then every page says noindex,
 * so the vercel.app preview addresses never show up in Google.
 */
export const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export const robotsMeta: Metadata["robots"] = indexable
  ? {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    }
  : { index: false, follow: false, googleBot: { index: false, follow: false } };

/** Primary geographic & regional coverage across HP, Uttarakhand, Punjab (+ Utah remote). */
export const coreRegions = [
  "Kullu",
  "Manali",
  "Mandi",
  "Shimla",
  "Dharamshala",
  "Solan",
  "Kasol",
  "Himachal Pradesh",
  "Dehradun",
  "Rishikesh",
  "Haridwar",
  "Mussoorie",
  "Nainital",
  "Uttarakhand",
  "Chandigarh",
  "Mohali",
  "Ludhiana",
  "Amritsar",
  "Jalandhar",
  "Patiala",
  "Punjab",
  "Utah",
];

/** Schema.org areaServed entries for Himachal Pradesh, Uttarakhand, Punjab & Utah. */
export const areaServedSchema = [
  { "@type": "State", name: "Himachal Pradesh", containedInPlace: { "@type": "Country", name: "India" } },
  { "@type": "State", name: "Uttarakhand", containedInPlace: { "@type": "Country", name: "India" } },
  { "@type": "State", name: "Punjab", containedInPlace: { "@type": "Country", name: "India" } },
  { "@type": "City", name: "Kullu" },
  { "@type": "City", name: "Manali" },
  { "@type": "City", name: "Mandi" },
  { "@type": "City", name: "Shimla" },
  { "@type": "City", name: "Dharamshala" },
  { "@type": "City", name: "Dehradun" },
  { "@type": "City", name: "Rishikesh" },
  { "@type": "City", name: "Chandigarh" },
  { "@type": "City", name: "Mohali" },
  { "@type": "City", name: "Ludhiana" },
  { "@type": "City", name: "Amritsar" },
  { "@type": "State", name: "Utah", containedInPlace: { "@type": "Country", name: "United States" } },
];

/** High-intent geo meta tags matching the Google Business Profile in Kullu, HP. */
export const geoMetaTags: Record<string, string> = {
  "geo.region": "IN-HP",
  "geo.placename": "Kullu, Himachal Pradesh",
  "geo.position": "31.9579;77.1095",
  ICBM: "31.9579, 77.1095",
};

/**
 * Targeted regional SEO keyword clusters mapped per Xane Media service slug.
 * Grounded in North India SMB search patterns across HP, Uttarakhand, and Punjab.
 */
export const mediaServiceKeywords: Record<string, string[]> = {
  "web-development": [
    "website development Himachal Pradesh",
    "web design company Kullu Manali",
    "website developer Shimla Mandi",
    "web development company Dehradun Rishikesh",
    "website development Punjab Ludhiana Chandigarh",
    "mobile first business website India",
  ],
  "ecommerce-websites": [
    "ecommerce website development Himachal Pradesh",
    "ecommerce developer Punjab Ludhiana",
    "online store design Chandigarh Mohali",
    "Shopify WooCommerce developer Dehradun Uttarakhand",
    "local brand online store Kullu shawl craft",
  ],
  "landing-pages": [
    "landing page design for Meta ads India",
    "high converting landing page Himachal Pradesh",
    "lead generation landing page Chandigarh Punjab",
    "ad landing page developer Dehradun",
  ],
  "website-maintenance-hosting": [
    "website maintenance services Himachal Pradesh",
    "website hosting and support Kullu Manali",
    "website AMC and security Punjab Chandigarh",
    "website speed optimization Uttarakhand",
  ],
  "crm-development": [
    "custom CRM development Himachal Pradesh",
    "CRM development company Punjab Chandigarh",
    "WhatsApp CRM for small business India",
    "CRM software developer Dehradun Uttarakhand",
    "custom lead management CRM Kullu Manali",
  ],
  "database-management": [
    "database design and management India",
    "business database development Himachal Pradesh",
    "PostgreSQL Supabase developer Punjab Chandigarh",
    "custom data architecture Uttarakhand",
  ],
  "custom-apps": [
    "custom app development Himachal Pradesh",
    "web and mobile app developer Punjab Ludhiana",
    "custom software company Dehradun Uttarakhand",
    "hotel booking app developer Manali Shimla",
  ],
  "business-automation": [
    "WhatsApp automation services Himachal Pradesh",
    "WhatsApp Business API setup Chandigarh Punjab",
    "AI WhatsApp chatbot for lead qualification India",
    "business workflow automation Dehradun Uttarakhand",
    "automated follow-up system Kullu Manali",
  ],
  consulting: [
    "digital growth consulting Himachal Pradesh",
    "business tech consultant Kullu Manali Shimla",
    "digital strategy agency Chandigarh Punjab",
    "hospitality technology consultant Uttarakhand",
  ],
  "seo-google-business-profile": [
    "local SEO services Himachal Pradesh",
    "Google Business Profile optimization Kullu Manali",
    "SEO agency Punjab Ludhiana Amritsar Chandigarh",
    "local SEO Dehradun Rishikesh Uttarakhand",
    "AI search optimization India",
  ],
  "performance-marketing": [
    "Meta ads agency Himachal Pradesh",
    "Facebook Instagram ads management Punjab Chandigarh",
    "lead generation agency Dehradun Uttarakhand",
    "performance marketing agency Manali Shimla",
  ],
  "social-media": [
    "social media marketing agency Himachal Pradesh",
    "Instagram management Kullu Manali Shimla",
    "social media agency Chandigarh Ludhiana Punjab",
    "social media services Dehradun Rishikesh",
    "reels production and social media management",
  ],
  "brand-production": [
    "brand shoot Kullu Manali Himachal Pradesh",
    "commercial photography videography Manali",
    "product photography Himachal shawl woollen apparel",
    "hotel resort drone shoot Himachal Uttarakhand",
    "brand film production Chandigarh Punjab Dehradun",
  ],
  "branding-logo-design": [
    "branding agency Himachal Pradesh",
    "logo design company Kullu Manali Shimla",
    "brand identity design Chandigarh Ludhiana Punjab",
    "packaging and logo design Dehradun Uttarakhand",
  ],
};

/** Targeted B2B hospitality keyword clusters per Xane Experiences service slug. */
export const expServiceKeywords: Record<string, string[]> = {
  "hotel-resort-management": [
    "hotel management company Himachal Pradesh",
    "resort management company Manali Shimla Kullu",
    "hotel operations management Uttarakhand Rishikesh Mussoorie",
    "boutique hotel management North India",
  ],
  "restaurant-management": [
    "restaurant management company Himachal Pradesh",
    "cafe management Manali Kullu Shimla",
    "restaurant consulting Chandigarh Punjab Dehradun",
  ],
  "hotel-marketing": [
    "hotel marketing agency Himachal Pradesh",
    "hotel digital marketing Manali Shimla Kasol",
    "resort marketing agency Rishikesh Dehradun Uttarakhand",
    "OTA listing optimization MakeMyTrip Booking.com",
  ],
  "restaurant-marketing": [
    "restaurant marketing agency Manali Kullu",
    "cafe Instagram marketing Chandigarh Dehradun",
    "local SEO for restaurants Himachal Uttarakhand",
  ],
  "booking-websites": [
    "hotel booking website design Himachal Pradesh",
    "direct booking website for resorts Manali Shimla",
    "homestay website development Uttarakhand Rishikesh",
    "commission free hotel booking engine India",
  ],
  "hotel-automation": [
    "hotel WhatsApp automation India",
    "automated guest check-in and review follow-up",
    "hospitality automation Himachal Pradesh Uttarakhand",
  ],
  "restaurant-automation": [
    "QR menu and ordering system for restaurants",
    "restaurant reservation automation Himachal Punjab Uttarakhand",
    "WhatsApp ordering system for cafes",
  ],
  "hospitality-shoots": [
    "hotel photography and drone shoot Manali Kullu",
    "resort video shoot Himachal Pradesh Uttarakhand",
    "hospitality photography Rishikesh Mussoorie Shimla",
  ],
};

/** Default broad keyword set for each site root layout. */
export const mediaHomeKeywords = [
  "Xane Media",
  "Xane Media Kullu",
  "website development Himachal Pradesh",
  "CRM development Himachal Pradesh",
  "WhatsApp automation Himachal Pradesh",
  "social media services Kullu Manali",
  "brand shoot Manali Kullu",
  "web development company Punjab Chandigarh",
  "CRM developer Uttarakhand Dehradun",
  "local SEO and Google Business Profile India",
  "digital agency Kullu Manali Shimla",
];

export const expHomeKeywords = [
  "Xane Experiences",
  "hotel management company Himachal Pradesh",
  "resort marketing agency Manali Kullu",
  "restaurant management Himachal Pradesh",
  "hotel digital marketing Uttarakhand Rishikesh",
  "direct booking website for hotels India",
  "hospitality shoots Manali Shimla",
  "hotel WhatsApp automation",
];
