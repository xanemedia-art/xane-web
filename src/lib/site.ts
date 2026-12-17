/** Business details. Keep these identical to the Google Business Profile. */
export const site = {
  name: "Xane Media",
  url: "https://xanemedia.consulting",
  experiencesUrl: process.env.NEXT_PUBLIC_EXPERIENCES_URL ?? "https://experiences.xanemedia.consulting",
  mediaUrl: process.env.NEXT_PUBLIC_MEDIA_URL ?? "https://xanemedia.consulting",
  phone: "+91 76500 07000",
  phoneHref: "tel:+917650007000",
  whatsapp: "917650007000",
  email: "xanemedia@gmail.com",
  instagram: "https://www.instagram.com/xane.media/",
  address: {
    street: "147/9 College Road, Dhalpur",
    city: "Kullu",
    region: "Himachal Pradesh",
    postal: "175101",
    country: "IN",
  },
  mapsUrl: "https://maps.google.com/maps?cid=14623943193099637057",
  reviewUrl: "https://search.google.com/local/writereview?placeid=ChIJMXJixfX3BDkRQREyaNqu8so",
  founded: 2020,
} as const;

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
