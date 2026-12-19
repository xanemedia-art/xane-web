import type { Item, QA, ServiceCopy, SimplePage } from "./types";

/**
 * Xane Experiences copy. B2B only: written for hotel, resort and restaurant
 * owners, never for travellers. Voice: proper nouns and restraint (content-brief/VOICE.md).
 */

export const expHome = {
  metaTitle: "Xane Experiences | Hotel and restaurant management in Himachal",
  metaDescription:
    "Xane Experiences runs marketing, direct bookings, automation and day-to-day management for hotels, resorts and restaurants in Kullu, Manali and Himachal.",
  eyebrow: "For hotel, resort and restaurant owners in Himachal",
  h1: "Hotel and restaurant management in Himachal",
  sub: "We run marketing, direct bookings, automation and day-to-day operations for hotels, resorts and restaurants across the Kullu and Parvati valleys.",
  primary: "Request a free call",
  secondary: "See the properties",
  services: {
    heading: "What we run for owners",
    body: "Take the whole property off your plate with 360° management, or start with one service.",
  },
  portfolio: {
    heading: "Properties we work with",
    body: "Resorts, boutique hotels and villas from Kasol to Manali, and an adventure tour partner.",
  },
  difference: {
    heading: "Management with its own tech team",
    body: "Xane Experiences is part of Xane Media, so the people running your marketing also build your booking website, CRM and WhatsApp automation. Nothing waits on an outside developer.",
  },
  process: { heading: "How we take over a property", body: "Four steps, starting with a visit." },
  close: {
    heading: "Talk to us about your property",
    body: "Tell us the property, the number of rooms or covers and what you want handled. The first call is free.",
  },
};

export const expProcess: { heading: string; items: Item[] } = {
  heading: "How we work with a property",
  items: [
    { title: "Visit and audit", body: "We see the property, your listings, your bookings and how the team runs today." },
    { title: "Plan and proposal", body: "A written plan for what we take over, with a custom quote." },
    { title: "Takeover", body: "We set up the website, listings, automation and reporting, then start running them." },
    { title: "Monthly review", body: "Bookings, reviews and spend reported every month, with the next month's plan." },
  ],
};

export const expFaqs: QA[] = [
  { q: "Do you sell holiday packages or rooms?", a: "No. Xane Experiences works for property owners. Guests book directly with the hotel or restaurant." },
  { q: "Do I have to hand over the whole property?", a: "No. You can start with one service, such as marketing or a booking website, and add more later." },
  { q: "Which areas do you cover?", a: "Kullu, Manali, the Parvati valley, Jibhi, Banjar, Naggar and the rest of Himachal Pradesh." },
  { q: "How do you charge?", a: "Every property gets a custom quote after a visit, based on its size and what we take over." },
  { q: "Will my staff stay?", a: "Yes. We work with your team and train them on the systems we set up." },
];

export const expServiceCopy: Record<string, ServiceCopy> = {
  "hotel-resort-management": {
    metaTitle: "Hotel and resort management in Himachal",
    metaDescription:
      "360° management for hotels and resorts in Kullu, Manali and Himachal: marketing, bookings, OTA listings, staff systems and monthly reporting.",
    h1: "360° hotel and resort management in Himachal",
    sub: "We run your property's marketing, bookings, listings and operations as one team, and report to you every month.",
    problem: {
      heading: "An owner running everything alone",
      body: "Answering enquiries, fixing listings, chasing staff and posting on Instagram leaves no time to grow the property.",
    },
    includes: {
      heading: "What 360° management covers",
      items: [
        { title: "Marketing and social media", body: "Instagram, Google profile and ads run every month." },
        { title: "Bookings and listings", body: "Direct booking website, OTA listings and rates kept in line." },
        { title: "Operations systems", body: "Check-in, housekeeping and maintenance tracked on simple tools." },
        { title: "Monthly reporting", body: "Occupancy, bookings by source, reviews and spend in one report." },
      ],
    },
    steps: {
      heading: "How management starts",
      items: [
        { title: "Visit", body: "We spend time at the property and with your team." },
        { title: "Proposal", body: "What we take over, how we report and the custom quote." },
        { title: "Setup", body: "Website, listings, automation and reports set up." },
        { title: "Run", body: "We manage month to month and meet you to review." },
      ],
    },
    faqs: [
      { q: "Do you replace my manager?", a: "Not usually. We work alongside your manager and take over marketing, bookings and systems." },
      { q: "Can you manage more than one property?", a: "Yes. Fyra Group, for example, has three properties in Manali." },
      { q: "How long is the agreement?", a: "Terms are set in the proposal for each property." },
    ],
    related: ["hotel-marketing", "booking-websites", "hotel-automation"],
  },

  "restaurant-management": {
    metaTitle: "Restaurant and café management in Himachal",
    metaDescription:
      "Management for restaurants and cafés in Kullu and Manali: marketing, menus, reservations, ordering systems and monthly reporting by Xane Experiences.",
    h1: "Restaurant and café management in Himachal",
    sub: "We run marketing, reservations, ordering systems and reporting for restaurants and cafés, so the kitchen can focus on food.",
    problem: {
      heading: "Busy weekends, empty weekdays",
      body: "A full Saturday and a quiet Tuesday usually means the restaurant is found by walk-ins only. Planned marketing and repeat-guest messages even it out.",
    },
    includes: {
      heading: "What restaurant management covers",
      items: [
        { title: "Marketing", body: "Google profile, Instagram and offers planned for slow days." },
        { title: "Menus and pricing", body: "Menus laid out for print, QR and delivery apps." },
        { title: "Reservations and orders", body: "Table bookings and orders taken online and on WhatsApp." },
        { title: "Reporting", body: "Covers, top dishes and reviews every month." },
      ],
    },
    steps: {
      heading: "How it starts",
      items: [
        { title: "Visit", body: "We eat, watch a service and talk to the team." },
        { title: "Proposal", body: "What we run and the custom quote." },
        { title: "Setup", body: "Menus, listings and booking tools set up." },
        { title: "Run", body: "Monthly marketing, reports and review." },
      ],
    },
    faqs: [
      { q: "Do you work in the kitchen?", a: "No. We handle marketing, systems and reporting. The kitchen stays yours." },
      { q: "Can you help with delivery apps?", a: "Yes. We set up and keep listings, photos and menus current." },
    ],
    related: ["restaurant-marketing", "restaurant-automation", "hospitality-shoots"],
  },

  "hotel-marketing": {
    metaTitle: "Hotel marketing in Kullu and Manali",
    metaDescription:
      "Instagram, Google Business Profile, OTA listings and Meta ads for hotels and homestays in Kullu, Manali and Himachal, from Xane Experiences.",
    h1: "Hotel marketing for Kullu and Manali",
    sub: "We run your Instagram, Google profile, OTA listings and Meta ads, with content shot at your property by our own crew.",
    problem: {
      heading: "Rooms full only in peak season",
      body: "Most valley properties fill in May, June and snow season, then wait. Steady marketing brings bookings in the shoulder months too.",
    },
    includes: {
      heading: "What hotel marketing includes",
      items: [
        { title: "Instagram and reels", body: "A monthly plan, shoots at the property and posting." },
        { title: "Google Business Profile", body: "Photos, posts, offers and review replies." },
        { title: "OTA listings", body: "Photos, descriptions and amenities corrected on booking sites." },
        { title: "Meta ads", body: "Campaigns for the months that need bookings." },
      ],
    },
    steps: {
      heading: "How a month runs",
      items: [
        { title: "Plan", body: "Offers and content agreed with you." },
        { title: "Shoot", body: "Our crew shoots at the property." },
        { title: "Publish", body: "Posts, listings and ads go live." },
        { title: "Report", body: "Enquiries, bookings and spend." },
      ],
    },
    faqs: [
      { q: "Can marketing reduce my OTA commission?", a: "Marketing that drives guests to your own website and WhatsApp means more bookings without commission." },
      { q: "Do you write review replies?", a: "Yes, in your voice, after agreeing a style with you." },
    ],
    related: ["booking-websites", "hospitality-shoots", "hotel-automation"],
  },

  "restaurant-marketing": {
    metaTitle: "Restaurant marketing in Kullu and Manali",
    metaDescription:
      "Google Maps, Instagram and offers for restaurants and cafés in Kullu, Manali and Himachal, so diners find you and come back.",
    h1: "Restaurant marketing in Kullu and Manali",
    sub: "We get your restaurant found on Google Maps and Instagram, and bring regulars back with offers on WhatsApp.",
    problem: {
      heading: "Diners choose from the map",
      body: "Travellers in Manali pick where to eat from Google Maps photos and reviews. A thin profile loses the table to the place next door.",
    },
    includes: {
      heading: "What restaurant marketing includes",
      items: [
        { title: "Google Maps profile", body: "Menu, photos, hours and review replies kept current." },
        { title: "Instagram", body: "Food and space shot by our crew, posted every week." },
        { title: "Repeat-guest offers", body: "WhatsApp messages to past guests on slow days." },
      ],
    },
    steps: {
      heading: "How it runs",
      items: [
        { title: "Profile fix", body: "Menu, hours and photos corrected everywhere." },
        { title: "Shoot", body: "Dishes and space photographed." },
        { title: "Post and message", body: "Weekly posts and offers." },
        { title: "Report", body: "Calls, direction requests and reviews." },
      ],
    },
    faqs: [
      { q: "Do you handle Zomato and Swiggy?", a: "Yes. We keep photos, menus and descriptions current on delivery apps." },
      { q: "Can you shoot the menu?", a: "Yes. Food photography is part of our shoots." },
    ],
    related: ["restaurant-automation", "hospitality-shoots", "restaurant-management"],
  },

  "booking-websites": {
    metaTitle: "Hotel booking websites in Himachal",
    metaDescription:
      "Direct booking websites for hotels, resorts and homestays: room pages, live availability, online payment and WhatsApp confirmations. No OTA commission.",
    h1: "Direct booking websites for hotels",
    sub: "A website where guests see your rooms, check dates and pay you directly, with a WhatsApp confirmation and no OTA commission.",
    problem: {
      heading: "Commission on every OTA booking",
      body: "Guests who already know your property still book through an OTA and pay the platform. A direct booking site gives them a reason to book with you.",
    },
    includes: {
      heading: "What a booking website includes",
      items: [
        { title: "Room pages", body: "Every room with photos, size, beds and what is included." },
        { title: "Availability and payment", body: "Guests pick dates and pay online through an Indian gateway." },
        { title: "Confirmations", body: "WhatsApp and email confirmations sent to the guest and to you." },
        { title: "Found on Google", body: "Linked from your Google profile and written for local searches." },
      ],
    },
    steps: {
      heading: "How it gets built",
      items: [
        { title: "Visit", body: "Rooms, rates and how you take bookings today." },
        { title: "Quote", body: "Pages, booking setup and price in writing." },
        { title: "Build", body: "A working preview you test with real dates." },
        { title: "Launch", body: "Live, linked from Google and Instagram, with your team trained." },
      ],
    },
    faqs: [
      { q: "Will it clash with my OTA calendar?", a: "We plan availability with your OTA calendar on the first call, so a room is never sold twice." },
      { q: "Who builds it?", a: "Xane Media's web team, the same people who run your marketing." },
      { q: "Can guests pay a deposit?", a: "Yes. Full payment, deposit or pay at the property can each be switched on." },
    ],
    related: ["hotel-marketing", "hotel-automation", "hospitality-shoots"],
  },

  "hotel-automation": {
    metaTitle: "Hotel automation on WhatsApp | Xane Experiences",
    metaDescription:
      "WhatsApp confirmations, check-in details, review requests and staff task lists for hotels and homestays in Himachal, set up by Xane Experiences.",
    h1: "Hotel automation on WhatsApp",
    sub: "Booking confirmations, check-in details, review requests and staff tasks sent automatically, so your team stops typing the same messages.",
    problem: {
      heading: "The same five messages to every guest",
      body: "Directions, check-in time, Wi-Fi, checkout and a review request, typed by hand for each booking. They can all send themselves.",
    },
    includes: {
      heading: "What we automate",
      items: [
        { title: "Guest messages", body: "Confirmation, directions, check-in details and checkout reminders on WhatsApp." },
        { title: "Review requests", body: "A message after checkout asking happy guests for a Google review." },
        { title: "Staff tasks", body: "Housekeeping and maintenance lists sent to the right person." },
        { title: "Daily summary", body: "Arrivals, departures and payments on your phone each morning." },
      ],
    },
    steps: {
      heading: "How we set it up",
      items: [
        { title: "Map guest messages", body: "Everything your team sends a guest today." },
        { title: "Write and approve", body: "Messages written in your property's voice." },
        { title: "Connect", body: "Linked to your bookings so they send on time." },
        { title: "Check", body: "We watch the first weeks and adjust." },
      ],
    },
    faqs: [
      { q: "Do guests reply to a bot?", a: "Replies go to your team. Automation only sends the routine messages." },
      { q: "Does it need the WhatsApp Business API?", a: "Yes. We set it up in your property's name." },
    ],
    related: ["booking-websites", "hotel-resort-management", "hotel-marketing"],
  },

  "restaurant-automation": {
    metaTitle: "Restaurant automation: QR menus and orders",
    metaDescription:
      "QR menus, table reservations, WhatsApp ordering and kitchen tickets for restaurants and cafés in Himachal, set up by Xane Experiences.",
    h1: "Restaurant automation: QR menus and orders",
    sub: "QR menus, table reservations and WhatsApp orders that reach the kitchen as tickets, so staff spend less time on phones and order pads.",
    problem: {
      heading: "Orders lost between phone and kitchen",
      body: "Phone orders scribbled on paper and reservations in a notebook mean mistakes on busy nights.",
    },
    includes: {
      heading: "What we set up",
      items: [
        { title: "QR menus", body: "A menu on the guest's phone, updated in minutes." },
        { title: "Reservations", body: "Tables booked online with a WhatsApp confirmation." },
        { title: "Orders to the kitchen", body: "Table and WhatsApp orders printed or shown as kitchen tickets." },
      ],
    },
    steps: {
      heading: "How it runs",
      items: [
        { title: "Watch a service", body: "We see how orders move today." },
        { title: "Plan", body: "Which steps to automate first." },
        { title: "Set up", body: "Menus, booking and order flow." },
        { title: "Train", body: "Staff trained before a busy night." },
      ],
    },
    faqs: [
      { q: "Do guests need an app?", a: "No. QR menus and bookings open in the phone's browser." },
      { q: "Can prices change quickly?", a: "Yes. Update the menu once and it changes everywhere." },
    ],
    related: ["restaurant-management", "restaurant-marketing", "booking-websites"],
  },

  "hospitality-shoots": {
    metaTitle: "Hotel and restaurant photo and video shoots",
    metaDescription:
      "Room, food, drone and reel shoots for hotels, resorts and restaurants in Kullu, Manali and Himachal, by Xane Experiences' production crew.",
    h1: "Hotel and restaurant shoots in Himachal",
    sub: "Rooms, food, drone footage and reels shot at your property by our crew, delivered for your website, OTAs and Instagram.",
    problem: {
      heading: "Guests book from photos",
      body: "Dark rooms and phone pictures on a booking site make a good property look ordinary.",
    },
    includes: {
      heading: "What a shoot covers",
      items: [
        { title: "Rooms and spaces", body: "Every room type, lobby, dining and grounds." },
        { title: "Food and drink", body: "Signature dishes and the dining room." },
        { title: "Drone", body: "The property in its valley, where flying is allowed." },
        { title: "Reels", body: "Vertical edits for Instagram and ads." },
      ],
    },
    steps: {
      heading: "How a shoot runs",
      items: [
        { title: "Shot list", body: "Agreed with you before the day." },
        { title: "Shoot", body: "Morning, daylight and evening light." },
        { title: "Edit", body: "One look across every file." },
        { title: "Deliver", body: "Sizes for web, OTAs and social." },
      ],
    },
    faqs: [
      { q: "When is the best time to shoot?", a: "Clear mornings for exteriors; snow season if your guests come for snow." },
      { q: "Can you update OTA photos for us?", a: "Yes. We upload the new photos to your listings." },
    ],
    related: ["hotel-marketing", "booking-websites", "restaurant-marketing"],
  },
};

export const expAudienceCopy: Record<string, { h1: string; sub: string; needs: Item[]; services: string[]; metaDescription: string }> = {
  "boutique-hotels": {
    h1: "Management for boutique hotels in Himachal",
    sub: "Small hotels with a character of their own, such as Himalayan Kothi's Kathkuni house in Kais.",
    needs: [
      { title: "Direct bookings", body: "A booking site that tells the property's story." },
      { title: "Photos that match the place", body: "Shoots that show the wood, stone and views." },
      { title: "Steady occupancy", body: "Marketing for the months between peaks." },
    ],
    services: ["booking-websites", "hotel-marketing", "hospitality-shoots", "hotel-automation"],
    metaDescription: "Marketing, booking websites, shoots and automation for boutique hotels in Kullu, Manali and Himachal, from Xane Experiences.",
  },
  resorts: {
    h1: "Management for resorts and hotel groups",
    sub: "Larger properties and groups, such as Kailasha near Kasol and Fyra Group's three properties in Manali.",
    needs: [
      { title: "One system across properties", body: "Bookings and reports for every property in one place." },
      { title: "Events and seasons", body: "Campaigns for festivals, weddings and snow season." },
      { title: "Staff tools", body: "Task and maintenance tracking for larger teams." },
    ],
    services: ["hotel-resort-management", "hotel-marketing", "hotel-automation", "booking-websites"],
    metaDescription: "360° management, marketing and automation for resorts and multi-property hotel groups in Himachal, from Xane Experiences.",
  },
  "homestays-villas": {
    h1: "Management for homestays and villas",
    sub: "Private villas and family-run stays, such as The Aangan in Dobhi and Kriday Villa in Jagatsukh.",
    needs: [
      { title: "Bookings without a front desk", body: "Online booking and WhatsApp check-in for small teams." },
      { title: "Found on Google", body: "A complete Google profile and booking site." },
      { title: "Long-stay guests", body: "Offers for workations and long stays in the off-season." },
    ],
    services: ["booking-websites", "hotel-automation", "hotel-marketing", "hospitality-shoots"],
    metaDescription: "Booking websites, WhatsApp check-in and marketing for homestays and private villas in Kullu and Manali, from Xane Experiences.",
  },
  "restaurants-cafes": {
    h1: "Management for restaurants and cafés",
    sub: "Dining rooms, cafés and bakeries across the Kullu valley.",
    needs: [
      { title: "Found on the map", body: "Menus, photos and reviews on Google Maps." },
      { title: "Faster service", body: "QR menus and orders that reach the kitchen." },
      { title: "Regulars", body: "WhatsApp offers to past guests on slow days." },
    ],
    services: ["restaurant-management", "restaurant-marketing", "restaurant-automation", "hospitality-shoots"],
    metaDescription: "Marketing, QR menus, reservations and management for restaurants and cafés in Kullu and Manali, from Xane Experiences.",
  },
};

/** Portfolio pages use only facts published by each property. What Xane did for each is supplied by the owner later. */
export const expPortfolioCopy: Record<string, { intro: string; facts: string[] }> = {
  kailasha: {
    intro: "A boutique heritage resort beside the Parvati river near Kasol, with an apple estate, a wildlife sanctuary nearby and mountains on three sides.",
    facts: ["Parvati Valley, near Kasol", "Kath-Kuni cottages by the river", "Restaurants and organic food on site"],
  },
  "fyra-group": {
    intro: "Three properties in Manali: Fyra Hotel in Prini with 23 rooms, Fyra Aashiyana The Ghar with 16 rooms, and Fyra Ashapuri Snow Inn, built with heating and cooling for winter stays.",
    facts: ["Manali, Himachal Pradesh", "3 properties", "Fyra Hotel: 23 rooms; Aashiyana The Ghar: 16 rooms"],
  },
  "himalayan-kothi": {
    intro: "A Kathkuni boutique stay of cedar and stone in Kais, about 12 km from Kullu and 35 km from Manali, known for slow Pahari food and forest trails.",
    facts: ["Kais, between Kullu and Manali", "Kathkuni architecture", "Pets welcome"],
  },
  "kriday-villa": {
    intro: "A riverside boutique villa on the Jagatsukh side of Manali, with garden rooms, studios and a timber attic, hosted by Savya.",
    facts: ["Jagatsukh, Manali", "Garden, Studio and Attic rooms", "Riverside"],
  },
  "the-aangan": {
    intro: "A private luxury villa in Dobhi, away from main Manali, with a fireplace, a library and valley views.",
    facts: ["Dobhi, Kullu district", "Private villa", "Long stays and workations"],
  },
  "iat-himalaya": {
    intro: "International Adventure Travel Himalaya runs adventure tours across Manali, Shimla and Spiti, and has expanded to Nepal and Hong Kong.",
    facts: ["Adventure tour group", "Manali, Shimla, Spiti", "Tours in India, Nepal and Hong Kong"],
  },
};

export const expPages: Record<string, SimplePage> = {
  services: {
    metaTitle: "Services for hotel and restaurant owners",
    metaDescription: "Eight services for hotels, resorts and restaurants in Himachal: 360° management, marketing, booking websites, automation and shoots.",
    eyebrow: "Services",
    h1: "Services for hotel and restaurant owners",
    sub: "Hand over the whole property, or start with the one thing that needs fixing.",
  },
  portfolio: {
    metaTitle: "Properties we work with",
    metaDescription: "Kailasha, Fyra Group, Himalayan Kothi, Kriday Villa, The Aangan and IAT Himalaya: properties and partners Xane Experiences works with.",
    eyebrow: "Portfolio",
    h1: "Properties we work with in Himachal",
    sub: "From a heritage resort in the Parvati valley to a three-room villa in Dobhi.",
  },
  for: {
    metaTitle: "Who we work with",
    metaDescription: "Xane Experiences works with boutique hotels, resorts, homestays, villas, restaurants and cafés across Himachal.",
    eyebrow: "Who we work with",
    h1: "Who we work with",
    sub: "Four kinds of property, each with different needs.",
  },
  process: {
    metaTitle: "How we work with a property",
    metaDescription: "Visit, proposal, takeover and monthly review: how Xane Experiences starts working with a hotel, resort or restaurant.",
    eyebrow: "How it works",
    h1: "How we start with a property",
    sub: "Four steps, starting with a visit to your property.",
  },
  about: {
    metaTitle: "About Xane Experiences",
    metaDescription: "Xane Experiences is the hospitality arm of Xane Media, Kullu, running marketing and operations for hotels, resorts and restaurants. Part of Xane Media, est. 2020.",
    eyebrow: "About",
    h1: "About Xane Experiences",
    sub: "The hospitality arm of Xane Media in Kullu, working with hotels, resorts and restaurants across Himachal.",
    sections: [
      { heading: "Part of Xane Media", body: "Xane Media has built websites, CRMs and automation for more than 100 clients since 2020. Xane Experiences puts that team to work for hospitality owners." },
      { heading: "Where to find us", body: "147/9 College Road, Dhalpur, Kullu, Himachal Pradesh 175101. Visits by appointment." },
    ],
  },
  partner: {
    metaTitle: "Request a free call",
    metaDescription: "Tell Xane Experiences about your hotel, resort or restaurant. We reply and set up a free call.",
    eyebrow: "Free call",
    h1: "Request a free call about your property",
    sub: "Tell us the property, its size and what you want handled. We reply on WhatsApp or email.",
  },
  contact: {
    metaTitle: "Contact",
    metaDescription: "Contact Xane Experiences in Kullu: WhatsApp or call +91 76500 07000 or email xanemedia@gmail.com.",
    eyebrow: "Contact",
    h1: "Contact Xane Experiences",
    sub: "WhatsApp is fastest. Visits to the Kullu office are by appointment.",
  },
  insights: {
    metaTitle: "Insights for owners",
    metaDescription: "Notes on bookings, marketing and operations for hotel and restaurant owners in Himachal, from Xane Experiences.",
    eyebrow: "Insights",
    h1: "Notes for hospitality owners",
    sub: "Bookings, OTAs, Google profiles and running a property in the valley.",
  },
};
