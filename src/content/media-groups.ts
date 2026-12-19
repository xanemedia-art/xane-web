/**
 * Visual grouping for Xane Media services: which picture and which interface
 * preview each group uses. Pictures are the generated studio images and real
 * client photographs (Kriday Villa, shot by the Xane crew).
 */
export type MockKind = "browser" | "crm" | "search" | "photo";

export const groupMeta: Record<string, { image: string; alt: string; mock: MockKind; line: string }> = {
  Build: {
    image: "/images/web.jpg",
    alt: "Laptop showing a website layout, mountains through the window",
    mock: "browser",
    line: "Websites and shops that load fast and send every enquiry to WhatsApp.",
  },
  Systems: {
    image: "/images/crm.jpg",
    alt: "Dashboard with a rising line chart",
    mock: "crm",
    line: "CRMs, databases, apps and automation that run the day-to-day.",
  },
  Grow: {
    image: "/images/automation.jpg",
    alt: "Notebook with a flowchart beside a phone and a cup of chai",
    mock: "search",
    line: "Search, ads, social media and advice that bring in customers.",
  },
  Brand: {
    image: "/images/clients/kriday-attic.jpg",
    alt: "Timber attic bedroom with red curtains at Kriday Villa, shot by the Xane crew",
    mock: "photo",
    line: "Photo, video and identity work shot and designed in the valley.",
  },
};
