import type { Item, QA, SimplePage } from "./types";

/** Xane Media page copy outside the service pages. Voice: content-brief/VOICE.md. */

export const mediaHome = {
  metaTitle: "Xane Media | Web development, CRMs and automation in Kullu",
  metaDescription:
    "Xane Media builds websites, CRMs, databases and automation for businesses in Himachal, Punjab and Utah, from Kullu since 2020. Custom quote after a free call.",
  eyebrow: "Kullu, Himachal Pradesh · Since 2020",
  h1: "Web development and CRM studio in Kullu",
  sub: "We build the websites, CRMs, databases and automations small businesses run on, and we have done it for more than 100 clients since 2020.",
  primary: "Get a custom quote",
  secondary: "See our services",
  services: {
    heading: "Services for owners who want one team",
    body: "Fourteen services under one roof, so your website, CRM, ads and shoots are built by people who talk to each other.",
  },
  difference: {
    heading: "We build the system and run it",
    body: "Most agencies stop at the website. Our team also builds the CRM behind it, automates the follow-ups and runs hotels and restaurants through Xane Experiences, so we design for how a business works day to day.",
  },
  process: { heading: "From a free call to a live system", body: "Every project follows the same four steps, and you see working previews along the way." },
  clients: {
    heading: "Clients across the valley",
    body: "Hotels, resorts and brands in Kullu, Manali and Kasol, alongside businesses in Punjab and Utah.",
  },
  about: {
    heading: "A Kullu team since 2020",
    body: "Xane Media started in Dhalpur, Kullu in 2020. We work with businesses across Himachal Pradesh and Punjab, and with clients in Utah, USA.",
  },
  close: {
    heading: "Tell us what you need built",
    body: "Answer four questions and we reply with next steps. The first call is free and the quote is written.",
  },
};

export const mediaProcess: { heading: string; items: Item[] } = {
  heading: "How we work",
  items: [
    { title: "Free call", body: "We look at your business and tell you plainly what to fix first." },
    { title: "Custom quote", body: "A written plan and price for exactly what you need. No packages." },
    { title: "Build", body: "We design, build and test, with a working preview at each stage." },
    { title: "Launch and support", body: "We go live, train your team and stay on call for fixes." },
  ],
};

export const mediaFaqs: QA[] = [
  { q: "How much does a project cost?", a: "Every project gets its own written quote after a free call, because a five-page website and a booking system with a CRM are different jobs." },
  { q: "Do you only work in Himachal?", a: "No. We are based in Kullu and work across Himachal Pradesh and Punjab, and with clients in Utah, USA. Calls and previews work from anywhere." },
  { q: "Can you work with the tools we already use?", a: "Usually yes. We connect websites and CRMs to WhatsApp, Google Sheets, payment gateways and booking platforms you already use." },
  { q: "Who looks after the site after launch?", a: "We can. Hosting, updates and fixes can be part of your quote, or we hand everything to your team with training." },
  { q: "How do I start?", a: "Send a few details through the quote form or WhatsApp us on +91 76500 07000. We reply and set up a free call." },
  { q: "Can I visit your office?", a: "Yes, by appointment, at 147/9 College Road, Dhalpur, Kullu." },
];

export const mediaIndustryCopy: Record<string, { h1: string; sub: string; needs: Item[]; services: string[]; metaDescription: string }> = {
  hospitality: {
    h1: "Websites and systems for hotels and restaurants",
    sub: "Booking websites, CRMs, automation and shoots for hotels, resorts and restaurants in Himachal. For full management, see Xane Experiences.",
    needs: [
      { title: "Direct bookings", body: "A booking website that takes payment, so fewer guests come through commission-charging OTAs." },
      { title: "Guest follow-ups", body: "Automatic WhatsApp confirmations, reminders and review requests." },
      { title: "Photos that sell rooms", body: "Room, food and drone shoots by our own crew." },
    ],
    services: ["web-development", "business-automation", "brand-production", "seo-google-business-profile"],
    metaDescription: "Booking websites, CRMs, WhatsApp automation and shoots for hotels, resorts and restaurants in Kullu, Manali and Himachal, from Xane Media.",
  },
  retail: {
    h1: "Online shops and systems for retailers",
    sub: "E-commerce sites, stock databases and WhatsApp order flows for shops and brands selling in Himachal and beyond.",
    needs: [
      { title: "Sell online", body: "A shop with Indian payment gateways and order alerts on WhatsApp." },
      { title: "One stock list", body: "Online and in-store stock in one database." },
      { title: "Repeat customers", body: "Customer lists and WhatsApp broadcasts for new arrivals and offers." },
    ],
    services: ["ecommerce-websites", "database-management", "business-automation", "performance-marketing"],
    metaDescription: "E-commerce websites, stock databases and WhatsApp order automation for retailers and brands in Himachal, built by Xane Media in Kullu.",
  },
  healthcare: {
    h1: "Websites and booking systems for clinics",
    sub: "Clinic websites, appointment booking and patient reminders for doctors, dentists and practitioners in Himachal.",
    needs: [
      { title: "Online appointments", body: "Patients pick a slot online and get a WhatsApp confirmation." },
      { title: "Fewer no-shows", body: "Reminders sent the day before each appointment." },
      { title: "Found on Maps", body: "A complete Google profile for searches like \"dentist near me\"." },
    ],
    services: ["web-development", "custom-apps", "business-automation", "seo-google-business-profile"],
    metaDescription: "Clinic websites, online appointment booking and WhatsApp reminders for doctors and dentists in Kullu and Himachal, from Xane Media.",
  },
  education: {
    h1: "Websites and enquiry systems for schools",
    sub: "Websites, admission enquiry CRMs and parent messaging for schools, coaching centres and training institutes.",
    needs: [
      { title: "Admission enquiries tracked", body: "Every enquiry from the website, calls and walk-ins in one CRM." },
      { title: "Parent updates", body: "Fee reminders and notices sent on WhatsApp." },
      { title: "Course pages", body: "One page per course, written for local searches." },
    ],
    services: ["web-development", "crm-development", "business-automation", "seo-google-business-profile"],
    metaDescription: "School and coaching centre websites, admission enquiry CRMs and WhatsApp parent messaging, built by Xane Media in Kullu.",
  },
  "real-estate": {
    h1: "Websites and lead CRMs for real estate",
    sub: "Project websites, lead CRMs and Meta ad campaigns for developers, agents and property managers in Himachal and Punjab.",
    needs: [
      { title: "Project pages", body: "A page per project with plans, photos, drone footage and location." },
      { title: "Lead tracking", body: "Ad and website leads in one CRM with follow-up reminders." },
      { title: "Site visit bookings", body: "Visitors book a site visit and get a WhatsApp confirmation." },
    ],
    services: ["landing-pages", "crm-development", "performance-marketing", "brand-production"],
    metaDescription: "Property websites, lead CRMs, drone shoots and Meta ads for real estate developers and agents in Himachal and Punjab, from Xane Media.",
  },
};

export const mediaLocationCopy: Record<string, { h1: string; sub: string; body: string; metaDescription: string }> = {
  kullu: {
    h1: "Web development and CRMs in Kullu",
    sub: "Our office is on College Road in Dhalpur, Kullu. Meet us in person or start on WhatsApp.",
    body: "We build websites, CRMs, automation and brand shoots for businesses across Kullu town, Bhuntar and Aut. Visits to the office are by appointment.",
    metaDescription: "Xane Media, Dhalpur, Kullu: websites, CRMs, databases, automation and brand shoots for Kullu businesses. Free call, custom quote.",
  },
  manali: {
    h1: "Websites and marketing for Manali businesses",
    sub: "Hotels, cafés and shops in Manali, an hour from our Kullu office.",
    body: "Much of our hospitality work is in and around Manali, including Kriday Villa in Jagatsukh, Fyra Group's properties and The Aangan in Dobhi. Our crew shoots on location.",
    metaDescription: "Websites, booking systems, Meta ads and shoots for hotels, cafés and shops in Manali, from Xane Media in Kullu.",
  },
  mandi: {
    h1: "Web development for businesses in Mandi",
    sub: "Websites, CRMs and automation for shops, clinics and schools across Mandi district.",
    body: "We work with Mandi businesses on calls and previews, and travel for shoots when the project needs it.",
    metaDescription: "Websites, CRMs, WhatsApp automation and shoots for businesses in Mandi, Himachal Pradesh, from Xane Media in Kullu.",
  },
  "himachal-pradesh": {
    h1: "Web development across Himachal Pradesh",
    sub: "From Kullu, we work with businesses in Manali, Kasol, Jibhi, Banjar, Naggar, Manikaran, Mandi and beyond.",
    body: "Our service area covers the Kullu and Parvati valleys and the rest of the state. Hospitality clients include Kailasha near Kasol and Himalayan Kothi in Kais.",
    metaDescription: "Websites, CRMs, automation and brand shoots for businesses across Himachal Pradesh, from Xane Media's office in Kullu.",
  },
  uttarakhand: {
    h1: "Web development, CRMs and WhatsApp automation in Uttarakhand",
    sub: "Websites, custom CRMs, WhatsApp automation, social media and brand shoots for businesses and resorts across Dehradun, Rishikesh, Haridwar, Mussoorie and Nainital.",
    body: "From our Kullu studio we work remotely with Uttarakhand founders, clinics, retreats and boutique hotels on weekly calls and live preview links. Our production crew travels across Dehradun, Rishikesh and Mussoorie for brand and hospitality shoots.",
    metaDescription: "Website development, CRM development, WhatsApp automation, local SEO, social media and brand shoots for Dehradun, Rishikesh, Mussoorie and Uttarakhand businesses by Xane Media.",
  },
  punjab: {
    h1: "Web development, CRMs and automation for businesses in Punjab",
    sub: "Websites, CRMs, Meta ads, local SEO and WhatsApp automation for Chandigarh, Mohali, Ludhiana, Amritsar and Jalandhar businesses.",
    body: "Most work runs smoothly on calls, WhatsApp and live online previews. Our crew travels across Chandigarh, Ludhiana and Amritsar for photo, video and product shoots.",
    metaDescription: "Websites, custom CRMs, WhatsApp automation, Meta ads, social media and shoots for Chandigarh, Mohali, Ludhiana, Amritsar and Punjab businesses, from Xane Media.",
  },
  "utah-usa": {
    h1: "Web development and CRMs for Utah businesses",
    sub: "Websites, custom apps and CRMs for small businesses in Utah, built by our team in India.",
    body: "We work with clients in Utah, USA across time zones, with scheduled calls and online previews at every stage.",
    metaDescription: "Websites, custom apps and CRMs for small businesses in Utah, USA, built by Xane Media with calls and previews across time zones.",
  },
};

export const mediaPages: Record<string, SimplePage> = {
  services: {
    metaTitle: "Services",
    metaDescription: "All 14 Xane Media services: web development, e-commerce, CRMs, databases, apps, automation, consulting, SEO, Meta ads, social media, shoots and branding.",
    eyebrow: "Services",
    h1: "Fourteen services from one Kullu team",
    sub: "Pick a service to see what it includes and how it runs. Not sure which one you need? Describe the problem in a quote request.",
  },
  work: {
    metaTitle: "Our work and clients",
    metaDescription: "Hotels, resorts and brands Xane Media works with, including Kailasha, Fyra Group, Himalayan Kothi, Kriday Villa, The Aangan and IAT Himalaya.",
    eyebrow: "Work",
    h1: "Clients we work with",
    sub: "More than 100 clients since 2020. These are some of the hotels, resorts and brands in the valley.",
  },
  industries: {
    metaTitle: "Industries",
    metaDescription: "Websites, CRMs and automation for hospitality, retail, clinics, schools and real estate in Himachal, from Xane Media.",
    eyebrow: "Industries",
    h1: "Industries we build for",
    sub: "Five kinds of business we know well, and the systems each one usually needs.",
  },
  locations: {
    metaTitle: "Where we work — Himachal Pradesh, Uttarakhand, Punjab & Utah",
    metaDescription: "Xane Media works from Kullu with businesses across Himachal Pradesh, Uttarakhand (Dehradun, Rishikesh, Mussoorie), Punjab (Chandigarh, Ludhiana, Amritsar) and Utah, USA.",
    eyebrow: "Locations",
    h1: "Where we work",
    sub: "Based in Dhalpur, Kullu. Working across Himachal Pradesh, Uttarakhand, Punjab and Utah, USA.",
  },
  process: {
    metaTitle: "How we work",
    metaDescription: "Free call, written quote, build with previews, launch and support: how every Xane Media project runs.",
    eyebrow: "Process",
    h1: "How a Xane Media project runs",
    sub: "Four steps from your first message to a system your team uses every day.",
    sections: [
      { heading: "What we need from you", body: "A short call, access to your current accounts, and someone who can answer questions about how your business works." },
      { heading: "What you get at each step", items: [
        { title: "After the call", body: "Our view of what to fix first." },
        { title: "With the quote", body: "Scope, timeline and price in writing." },
        { title: "During the build", body: "A working preview link you can click through." },
        { title: "At launch", body: "Training, logins and every file in your name." },
      ] },
    ],
  },
  about: {
    metaTitle: "About Xane Media",
    metaDescription: "Xane Media is a web development, CRM and automation studio in Dhalpur, Kullu, working since 2020 with more than 100 clients.",
    eyebrow: "About",
    h1: "About Xane Media, Kullu",
    sub: "A production and management company started in Kullu in 2020, building websites and business systems for more than 100 clients.",
    sections: [
      { heading: "Two companies, one team", body: "Xane Media builds websites, CRMs, databases and automation. Xane Experiences, our hospitality arm, runs marketing and operations for hotels, resorts and restaurants. Both draw on the same people." },
      { heading: "Where to find us", body: "147/9 College Road, Dhalpur, Kullu, Himachal Pradesh 175101. Open 24 hours, by appointment." },
    ],
  },
  quote: {
    metaTitle: "Get a custom quote",
    metaDescription: "Tell Xane Media what you need built. Answer four questions and we reply with next steps and a free call.",
    eyebrow: "Custom quote",
    h1: "Get a custom quote",
    sub: "Answer four questions. We reply on WhatsApp or email and set up a free call before we send a written quote.",
  },
  contact: {
    metaTitle: "Contact",
    metaDescription: "Contact Xane Media in Dhalpur, Kullu: WhatsApp or call +91 76500 07000, email xanemedia@gmail.com, or visit by appointment.",
    eyebrow: "Contact",
    h1: "Contact Xane Media",
    sub: "WhatsApp is fastest. You can also call, email or visit the Kullu office by appointment.",
  },
  faq: {
    metaTitle: "Questions",
    metaDescription: "Answers about Xane Media's pricing, service area, tools, support and how to start a project.",
    eyebrow: "Questions",
    h1: "Questions owners ask us",
    sub: "Pricing, service area, tools and support. If yours is not here, WhatsApp us.",
  },
  blog: {
    metaTitle: "Blog",
    metaDescription: "Practical notes on websites, CRMs, Google profiles and automation for business owners in Himachal, from Xane Media.",
    eyebrow: "Blog",
    h1: "Notes for business owners",
    sub: "Practical guides on websites, Google profiles, CRMs and automation for owners in Himachal.",
  },
  "thank-you": {
    metaTitle: "Message received",
    metaDescription: "Your message reached Xane Media.",
    eyebrow: "Sent",
    h1: "Your request is in",
    sub: "We reply on WhatsApp or email. If it is urgent, call +91 76500 07000.",
  },
};

/** Form and system microcopy. The one place a dry line is welcome. */
export const mediaMicro = {
  notFoundH1: "This page is not here",
  notFoundBody: "The link may be old, or the page moved when we rebuilt the site. The services and the quote form are still where you would expect.",
  formSent: "Your quote request is in. WhatsApp opened with your answers; send it and we reply there.",
  formErrorName: "Write your name so we know who to reply to.",
  formErrorBusiness: "Write your business name or a link to it.",
};
