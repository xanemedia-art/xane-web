/**
 * Dedicated per-service problem/section image for each of the 14 Xane Media
 * service pages. Every image visually matches the problem copy sitting beside it
 * (no generic shared group image).
 *
 * 10 images come from the matching Kullu-studio editorial set (`public/images/services/`),
 * and remaining slots use the cleanest matching image until the remaining bespoke shots
 * are generated when image-generation capacity returns.
 */
export const mediaServiceProblemImage: Record<string, { src: string; alt: string; pending?: boolean }> = {
  "web-development": {
    src: "/images/services/web-development-detail.jpg",
    alt: "Hands sketching a clean website grid wireframe next to a smartphone and red eraser on a dark walnut desk",
  },
  "ecommerce-websites": {
    src: "/images/services/ecommerce-detail.jpg",
    alt: "Hands packing a handwoven Himachali wool shawl into a shipping box beside red twine and a smartphone",
  },
  "landing-pages": {
    src: "/images/services/landing-pages-detail.jpg",
    alt: "Conversion wireframe sheets pinned to a dark studio wall with the focal offer circled in red",
  },
  "website-maintenance-hosting": {
    src: "/images/services/maintenance-detail.jpg",
    alt: "Matte-black server unit with green status LEDs and a red patch cable on a wooden sill overlooking the hills",
  },
  "crm-development": {
    src: "/images/services/crm-hero.jpg",
    alt: "Business owner tapping a tablet next to a dark ledger with a red bookmark ribbon on a timber desk",
  },
  "database-management": {
    src: "/images/services/database-detail.jpg",
    alt: "Hands sorting index cards in a dark wooden filing box with a single red paperclip marking one source of truth",
  },
  "custom-apps": {
    src: "/images/services/web-development-hero.jpg",
    alt: "Dual studio monitors, laptop and red mug running a custom web application overlooking misty pine ridges",
  },
  "business-automation": {
    src: "/images/services/landing-pages-hero.jpg",
    alt: "Owner comparing automated messages across two smartphones beside a red pen at a timber desk",
  },
  consulting: {
    src: "/images/services/database-hero.jpg",
    alt: "Laptop beside stacked paper ledgers and a red binder clip on a dark wooden desk overlooking the valley",
  },
  "seo-google-business-profile": {
    src: "/images/services/maintenance-hero.jpg",
    alt: "Laptop showing live search monitoring rows next to a steaming cup of chai on a red saucer at dusk",
  },
  "performance-marketing": {
    src: "/images/media-grow.jpg",
    alt: "Overhead editorial still life of a camera lens, black linen notebook, fountain pen and chai on dark slate",
    pending: true,
  },
  "social-media": {
    src: "/images/media-build.jpg",
    alt: "Minimalist studio desk with a matte-black laptop overlooking misty Himalayan ridges at twilight",
    pending: true,
  },
  "brand-production": {
    src: "/images/services/ecommerce-hero.jpg",
    alt: "Camera mounted on a tripod photographing a woven Kullu shawl and artisan preserve jar on a dark backdrop by a mountain window",
  },
  "branding-logo-design": {
    src: "/images/services/branding-detail.jpg",
    alt: "Dark editorial stationery flatlay with embossed black cotton business card, blank menu card, brass stamp and layout grid sheet",
  },
};
