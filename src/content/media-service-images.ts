/**
 * Photographs for the "problem" section of a service page. Only services with a
 * photograph that shows that exact work have one; the others run on words alone.
 */
export const mediaServiceProblemImage: Record<string, { src: string; alt: string } | undefined> = {
  "ecommerce-websites": {
    src: "/images/services/ecommerce-detail.jpg",
    alt: "Hands packing a handwoven wool shawl into a shipping box beside red twine and a smartphone",
  },
  "database-management": {
    src: "/images/services/database-detail.jpg",
    alt: "Hands sorting index cards in a wooden filing box, one marked with a red paperclip",
  },
  "brand-production": {
    src: "/images/services/ecommerce-hero.jpg",
    alt: "Camera on a tripod photographing a woven shawl and a jar against a dark backdrop by a window",
  },
  "branding-logo-design": {
    src: "/images/services/branding-detail.jpg",
    alt: "Blank stationery, a black card and a brass stamp laid out on dark stone",
  },
};
