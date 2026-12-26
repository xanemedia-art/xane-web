/** Which screen stands for each Xane Media service and service group. */
export type ScreenKind =
  | "website"
  | "shop"
  | "landing"
  | "care"
  | "crm"
  | "data"
  | "app"
  | "chat"
  | "plan"
  | "search"
  | "ads"
  | "social"
  | "shoot"
  | "identity";

export const groupMeta: Record<string, { screen: ScreenKind; line: string }> = {
  Build: { screen: "website", line: "Websites and shops that load fast and send every enquiry to WhatsApp." },
  Systems: { screen: "crm", line: "CRMs, databases, apps and automation that run the day-to-day." },
  Grow: { screen: "search", line: "Search, ads, social media and advice that bring in customers." },
  Brand: { screen: "shoot", line: "Photo, video and identity work shot and designed in the valley." },
};

export const serviceScreen: Record<string, ScreenKind> = {
  "web-development": "website",
  "ecommerce-websites": "shop",
  "landing-pages": "landing",
  "website-maintenance-hosting": "care",
  "crm-development": "crm",
  "database-management": "data",
  "custom-apps": "app",
  "business-automation": "chat",
  consulting: "plan",
  "seo-google-business-profile": "search",
  "performance-marketing": "ads",
  "social-media": "social",
  "brand-production": "shoot",
  "branding-logo-design": "identity",
};
