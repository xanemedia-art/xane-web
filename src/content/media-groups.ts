/**
 * Visual grouping for Xane Media services (used on the homepage capability ledger).
 * All four photographs come from the cohesive Kullu-studio editorial set
 * (dark timber desk, misty pine window, subtle crimson accent).
 */
export type MockKind = "browser" | "crm" | "search" | "photo";

export const groupMeta: Record<string, { image: string; alt: string; mock: MockKind; line: string }> = {
  Build: {
    image: "/images/services/web-development-hero.jpg",
    alt: "Dual studio monitors, laptop and red mug displaying a website layout overlooking misty pine hills",
    mock: "browser",
    line: "Websites and shops that load fast and send every enquiry to WhatsApp.",
  },
  Systems: {
    image: "/images/services/crm-hero.jpg",
    alt: "Owner tapping a tablet beside a dark ledger with a red bookmark on a timber desk overlooking the valley",
    mock: "crm",
    line: "CRMs, databases, apps and automation that run the day-to-day.",
  },
  Grow: {
    image: "/images/services/landing-pages-detail.jpg",
    alt: "Conversion layouts pinned to a dark wood studio wall with the focal offer circled in red",
    mock: "search",
    line: "Search, ads, social media and advice that bring in customers.",
  },
  Brand: {
    image: "/images/services/ecommerce-hero.jpg",
    alt: "Camera on a tripod photographing a woven Kullu shawl and artisan preserve jar beside a mountain window",
    mock: "photo",
    line: "Photo, video and identity work shot and designed in the valley.",
  },
};
