import type { ServiceCopy } from "./types";

/**
 * Xane Media service pages. Voice: technical and dry, translated for owners
 * (content-brief/VOICE.md). No prices, no invented results, no testimonials.
 */
export const mediaServiceCopy: Record<string, ServiceCopy> = {
  "web-development": {
    metaTitle: "Web development in Kullu and Himachal",
    metaDescription:
      "Business websites built by Xane Media in Kullu: fast pages, readable by Google, with WhatsApp and enquiry forms wired in. Custom quote after a free call.",
    h1: "Web development for businesses in Himachal",
    sub: "We design and build business websites that load fast on a phone, show up on Google and send every enquiry to your WhatsApp.",
    problem: {
      heading: "Most local websites lose the visitor",
      body: "A slow page, a broken contact form or a site Google cannot read sends people to the next result. Your website should bring you calls and messages every week.",
    },
    includes: {
      heading: "What your website comes with",
      items: [
        { title: "Pages built for your services", body: "One page per service, written so Google and AI search can match it to what people type." },
        { title: "Enquiries straight to WhatsApp", body: "Forms and buttons send the visitor's message to your WhatsApp and to an inbox we set up." },
        { title: "Fast on a phone", body: "Images sized for mobile and pages rendered on the server, so the site opens quickly on 4G." },
        { title: "Yours to edit", body: "Text, photos and services you can change yourself, with training when we hand it over." },
      ],
    },
    steps: {
      heading: "How the build runs",
      items: [
        { title: "Free call", body: "We look at your business, your current site and what customers search for." },
        { title: "Written quote", body: "A page list, a timeline and a price for exactly that scope." },
        { title: "Design and build", body: "You click through a working preview at each stage and tell us what to change." },
        { title: "Launch and handover", body: "We connect your domain, set up search tools and show your team how to update it." },
      ],
    },
    tools: ["Next.js", "Vercel", "Supabase", "Google Search Console", "Google Analytics", "WhatsApp"],
    faqs: [
      { q: "How much does a website cost?", a: "It depends on the number of pages and what the site has to do. After a free call we send a written quote for your exact scope." },
      { q: "How long does it take?", a: "The timeline is part of the quote. A small business site takes less time than a site with bookings, payments or a customer login." },
      { q: "Can you redesign my existing site?", a: "Yes. We keep what works, move your content across and redirect old addresses so you keep your Google ranking." },
      { q: "Do I own the website?", a: "Yes. The domain, the content and the code are yours." },
      { q: "Will it work with my Google Business Profile?", a: "Yes. We match your name, address and phone exactly and link the site from your profile." },
    ],
    related: ["seo-google-business-profile", "landing-pages", "website-maintenance-hosting"],
  },

  "ecommerce-websites": {
    metaTitle: "E-commerce websites in Himachal | Xane Media",
    metaDescription:
      "Online shops for Himachal businesses: product pages, Indian payment gateways, order alerts on WhatsApp and stock you can manage yourself. Custom quote.",
    h1: "E-commerce websites for Himachal brands",
    sub: "We build online shops that take payments through Indian gateways, alert you on WhatsApp for every order and let you manage stock from your phone.",
    problem: {
      heading: "Selling through DMs does not scale",
      body: "Taking orders in Instagram messages means missed payments, lost addresses and late replies. A shop handles the order while you pack the last one.",
    },
    includes: {
      heading: "What your shop comes with",
      items: [
        { title: "Product pages that sell", body: "Photos, sizes, variants and delivery details on every product, laid out for a phone screen." },
        { title: "Payments and invoices", body: "UPI, cards and net banking through Indian gateways such as Razorpay and Cashfree, with GST invoices." },
        { title: "Order alerts", body: "Every order reaches your WhatsApp and email with the customer's address and items." },
        { title: "Stock and orders dashboard", body: "Add products, change prices and mark orders shipped without calling us." },
      ],
    },
    steps: {
      heading: "How the shop gets built",
      items: [
        { title: "Free call", body: "We go through your products, delivery area and how you take payment today." },
        { title: "Written quote", body: "Scope, timeline and price, including the payment gateway setup." },
        { title: "Build and test orders", body: "We run real test orders end to end before anything goes live." },
        { title: "Launch", body: "Your shop goes live and we train you on the dashboard." },
      ],
    },
    tools: ["Next.js", "Supabase", "Razorpay", "Cashfree", "WhatsApp", "Google Merchant Center"],
    faqs: [
      { q: "Which payment methods can customers use?", a: "UPI, debit and credit cards, net banking and wallets, through an Indian payment gateway set up in your business name." },
      { q: "Can I ship outside Himachal?", a: "Yes. Delivery zones and charges are set per region, and we can connect a courier partner." },
      { q: "Can I manage products myself?", a: "Yes. You add products, photos and prices from a dashboard on your phone or laptop." },
      { q: "Do you take photos of the products?", a: "Our brand production team can shoot your products. It is quoted separately." },
    ],
    related: ["web-development", "performance-marketing", "brand-production"],
  },

  "landing-pages": {
    metaTitle: "Landing pages for ads | Xane Media, Kullu",
    metaDescription:
      "Single pages built for one ad campaign: one offer, one form, tracking set up for Meta and Google. Built in Kullu by Xane Media. Custom quote.",
    h1: "Landing pages for Meta and Google ads",
    sub: "One page for one offer, built to turn ad clicks into calls and form leads, with tracking that shows which ad brought each lead.",
    problem: {
      heading: "Ads sent to a homepage waste the click",
      body: "A visitor from an ad wants the offer they clicked on. A busy homepage makes them hunt for it, and most leave.",
    },
    includes: {
      heading: "What each landing page includes",
      items: [
        { title: "One offer, one action", body: "A page written around the ad's promise, with a single form or WhatsApp button." },
        { title: "Tracking that works", body: "Meta Pixel, Conversions API and Google tags set up so each lead shows its source." },
        { title: "Leads in one place", body: "Every form lands in a sheet or CRM and pings your WhatsApp." },
      ],
    },
    steps: {
      heading: "From ad to live page",
      items: [
        { title: "Brief", body: "The offer, the audience and where the ad will run." },
        { title: "Copy and design", body: "We write and design the page around that one offer." },
        { title: "Tracking", body: "We test every event in Meta and Google before ads go live." },
        { title: "Improve", body: "We change the page based on what the leads and numbers show." },
      ],
    },
    tools: ["Meta Ads Manager", "Meta Conversions API", "Google Ads", "Google Tag Manager", "WhatsApp"],
    faqs: [
      { q: "Can you also run the ads?", a: "Yes. Our performance marketing service plans, runs and reports on Meta ads." },
      { q: "How many landing pages do I need?", a: "One per offer or audience. A hotel offer and a restaurant offer should get separate pages." },
      { q: "Can it sit on my main domain?", a: "Yes, as a page on your site or on a subdomain." },
    ],
    related: ["performance-marketing", "web-development", "crm-development"],
  },

  "website-maintenance-hosting": {
    metaTitle: "Website maintenance and hosting | Xane Media",
    metaDescription:
      "Hosting, updates, backups, security and small edits for your website, handled by Xane Media in Kullu. One team to call when something breaks.",
    h1: "Website maintenance and hosting",
    sub: "We host your website, keep it updated and backed up, and make small changes when you need them, so you have one team to call.",
    problem: {
      heading: "A website left alone breaks slowly",
      body: "Expired domains, outdated plugins and broken forms happen quietly. You usually find out when a customer tells you.",
    },
    includes: {
      heading: "What maintenance covers",
      items: [
        { title: "Hosting and domain", body: "Fast hosting, SSL and domain renewals tracked so nothing lapses." },
        { title: "Updates and backups", body: "Software updated and the site backed up, with a restore if anything goes wrong." },
        { title: "Monitoring", body: "We check that forms, payments and key pages work, and fix what breaks." },
        { title: "Small edits", body: "Text, photo and price changes sent on WhatsApp and done by us." },
      ],
    },
    steps: {
      heading: "How it works",
      items: [
        { title: "Audit", body: "We check your current site, hosting and domain." },
        { title: "Move or take over", body: "We move it to our hosting or take over where it is." },
        { title: "Monthly care", body: "Updates, backups and checks run every month." },
        { title: "Report", body: "A short note of what was done and anything you should know." },
      ],
    },
    tools: ["Vercel", "Cloudflare", "Google Search Console", "WhatsApp"],
    faqs: [
      { q: "Can you maintain a site someone else built?", a: "Usually yes. We review it first and tell you plainly if a rebuild would cost less over time." },
      { q: "How do I ask for changes?", a: "Send them on WhatsApp. Small edits are part of the plan; bigger changes get a quote first." },
      { q: "What happens if the site goes down?", a: "We are alerted and work on it. You can also reach us on WhatsApp at any hour." },
    ],
    related: ["web-development", "seo-google-business-profile", "business-automation"],
  },

  "crm-development": {
    metaTitle: "Custom CRM development in Kullu | Xane Media",
    metaDescription:
      "A CRM built around how your team sells: leads from WhatsApp, your website and ads in one list, with follow-up reminders. Built by Xane Media.",
    h1: "Custom CRM development for growing teams",
    sub: "We build a CRM around how your team already sells, with every lead from WhatsApp, your website and ads in one list and a reminder for each follow-up.",
    problem: {
      heading: "Leads get lost between WhatsApp and Excel",
      body: "When enquiries sit in three phones, a diary and a spreadsheet, nobody knows who called back. Money leaks out of every missed follow-up.",
    },
    includes: {
      heading: "What your CRM does",
      items: [
        { title: "Every lead in one list", body: "Website forms, WhatsApp, ads and walk-ins land in the same place with their source." },
        { title: "Follow-up reminders", body: "Each lead gets a next step and a date, and your team is reminded when it is due." },
        { title: "Pipeline you can see", body: "New, contacted, quoted, won or lost, for every enquiry, on one screen." },
        { title: "Reports that answer questions", body: "Which source brings paying customers, who closes most, what is due this week." },
      ],
    },
    steps: {
      heading: "How we build it",
      items: [
        { title: "Map how you sell", body: "We sit with your team and write down every step from enquiry to payment." },
        { title: "Written quote", body: "The screens, the automations and the price." },
        { title: "Build in stages", body: "You use the first version early and we adjust it to how your team works." },
        { title: "Train and support", body: "Your team learns it in a session, and we stay on call after launch." },
      ],
    },
    tools: ["Supabase", "Next.js", "WhatsApp Business API", "Google Sheets", "Meta Lead Ads"],
    faqs: [
      { q: "Why not use an off-the-shelf CRM?", a: "Ready-made CRMs suit many teams. We build custom when your process, language or pricing model does not fit them, and we say so on the call if a ready-made tool would do." },
      { q: "Can it read leads from WhatsApp?", a: "Yes, through the WhatsApp Business API, along with your website forms and Meta lead ads." },
      { q: "Can my old data come across?", a: "Yes. We import customers and leads from Excel or Google Sheets." },
      { q: "Does it work on phones?", a: "Yes. Sales teams in the field use it on their phones." },
      { q: "Who owns the data?", a: "You do. It sits in a database in your name and can be exported at any time." },
    ],
    related: ["database-management", "business-automation", "custom-apps"],
  },

  "database-management": {
    metaTitle: "Database design and management | Xane Media",
    metaDescription:
      "Clean, structured databases for customers, stock, bookings and accounts: designed, migrated from Excel and kept backed up by Xane Media in Kullu.",
    h1: "Database design and management",
    sub: "We move your customers, stock, bookings and records out of scattered sheets into one structured database, backed up and safe to grow.",
    problem: {
      heading: "Ten copies of one spreadsheet",
      body: "When every staff member keeps their own version, numbers stop matching and nobody trusts the report. One clean database fixes the source.",
    },
    includes: {
      heading: "What we set up",
      items: [
        { title: "Database design", body: "Tables for customers, orders, stock or bookings, built around how your business runs." },
        { title: "Migration from Excel", body: "Your existing sheets cleaned, de-duplicated and moved across." },
        { title: "Access and security", body: "Each person sees only what their role needs, and every change is logged." },
        { title: "Backups", body: "Automatic backups and a tested restore." },
      ],
    },
    steps: {
      heading: "How it runs",
      items: [
        { title: "Review your data", body: "We look at every sheet and system you use today." },
        { title: "Design", body: "A structure you approve before anything moves." },
        { title: "Migrate and check", body: "Data moved, then checked against the originals." },
        { title: "Connect", body: "Your website, CRM or apps read from the same database." },
      ],
    },
    tools: ["PostgreSQL", "Supabase", "Google Sheets", "Excel"],
    faqs: [
      { q: "Is my data safe?", a: "Access is limited by role, connections are encrypted and backups run automatically." },
      { q: "Can my team still use spreadsheets?", a: "Yes. We can sync selected tables to Google Sheets for people who prefer them." },
      { q: "Can you work with an existing database?", a: "Yes. We audit it and fix structure, speed or security problems." },
    ],
    related: ["crm-development", "custom-apps", "business-automation"],
  },

  "custom-apps": {
    metaTitle: "Custom web and mobile apps | Xane Media, Kullu",
    metaDescription:
      "Web and mobile apps built for one business: staff apps, customer portals, booking and order systems. Designed and built by Xane Media in Kullu.",
    h1: "Custom web and mobile apps",
    sub: "We design and build apps for one business: staff tools, customer portals, booking and order systems that do exactly the job you need.",
    problem: {
      heading: "Paper and phone calls for every task",
      body: "When a process runs on registers and calls, it is slow to check and easy to get wrong. A small app can carry it.",
    },
    includes: {
      heading: "Apps we build",
      items: [
        { title: "Staff apps", body: "Check-ins, task lists, inspections and field reports on a phone." },
        { title: "Customer portals", body: "Customers log in to see orders, invoices, bookings or documents." },
        { title: "Booking and order systems", body: "Rooms, tables, appointments or orders, with payments and confirmations." },
      ],
    },
    steps: {
      heading: "How an app gets made",
      items: [
        { title: "Free call", body: "We learn the task the app must do and who will use it." },
        { title: "Screens first", body: "You click through the screens before any code is written." },
        { title: "Build in stages", body: "The first version goes to real users early." },
        { title: "Launch and support", body: "We publish it and keep it running." },
      ],
    },
    tools: ["Next.js", "Supabase", "WhatsApp Business API"],
    faqs: [
      { q: "Web app or mobile app?", a: "Most business tools work best as a web app that runs on any phone. We recommend an app-store app only when you need offline use or phone features." },
      { q: "Can it connect to my CRM or website?", a: "Yes. Everything we build can share one database." },
      { q: "What does it cost?", a: "Every app is quoted after a call, once the screens and features are agreed." },
    ],
    related: ["crm-development", "database-management", "business-automation"],
  },

  "business-automation": {
    metaTitle: "WhatsApp and business automation | Xane Media",
    metaDescription:
      "Automated follow-ups, WhatsApp replies, reminders and invoices for small businesses in Himachal. We map your process and automate the repeat work.",
    h1: "WhatsApp and business automation",
    sub: "We map how work moves through your business and automate the repeat parts: replies, reminders, follow-ups, invoices and reports.",
    problem: {
      heading: "The same message typed fifty times a day",
      body: "Price lists, booking confirmations and payment reminders take hours when someone types each one. Most of it can send itself.",
    },
    includes: {
      heading: "What we automate",
      items: [
        { title: "WhatsApp replies and broadcasts", body: "Instant answers to common questions and approved messages to customer lists." },
        { title: "Lead follow-ups", body: "New enquiries get a reply in minutes and a reminder for your team." },
        { title: "Bookings and reminders", body: "Confirmations, reminders and review requests sent at the right time." },
        { title: "Invoices and reports", body: "Invoices created from orders and a daily summary on your phone." },
      ],
    },
    steps: {
      heading: "How we automate",
      items: [
        { title: "Map the process", body: "We write down every step and who does it today." },
        { title: "Pick what to automate", body: "We start with the tasks that take the most hours." },
        { title: "Build and test", body: "Each automation runs on test data before real customers." },
        { title: "Watch and adjust", body: "We check the results in the first weeks and fix gaps." },
      ],
    },
    tools: ["WhatsApp Business API", "Google Sheets", "Supabase", "Razorpay", "Cashfree"],
    faqs: [
      { q: "Will customers know it is automated?", a: "Messages are written in your voice. Anything a customer asks beyond the script goes to a person." },
      { q: "Do I need the WhatsApp Business API?", a: "For automated messages at scale, yes. We set it up in your business name." },
      { q: "Can you automate my existing tools?", a: "Usually. We connect to what you already use before suggesting anything new." },
    ],
    related: ["crm-development", "custom-apps", "consulting"],
  },

  consulting: {
    metaTitle: "Digital and growth consulting | Xane Media, Kullu",
    metaDescription:
      "Plain advice on websites, CRMs, ads and operations for business owners in Himachal and Punjab. A clear plan of what to fix first, from Xane Media.",
    h1: "Digital and growth consulting for owners",
    sub: "We look at your website, sales, marketing and tools, then give you a written plan of what to fix first and what it will cost.",
    problem: {
      heading: "Too many vendors and no plan",
      body: "One agency for ads, another for the website, a freelancer for photos, and nobody looking at the whole picture. Money goes out and nobody can say what came back.",
    },
    includes: {
      heading: "What consulting covers",
      items: [
        { title: "Digital audit", body: "Your website, Google profile, social accounts, ads and lead handling, reviewed together." },
        { title: "A written plan", body: "What to fix first, what to stop paying for and what each step costs." },
        { title: "Process review", body: "How enquiries become customers, and where they drop off." },
      ],
    },
    steps: {
      heading: "How a consultation runs",
      items: [
        { title: "Free call", body: "You tell us where the business is and what is not working." },
        { title: "Audit", body: "We review your accounts, numbers and tools." },
        { title: "Plan", body: "A written plan in plain language, with priorities." },
        { title: "Do it or hand it off", body: "We can carry out the plan or brief your team to do it." },
      ],
    },
    faqs: [
      { q: "Do I have to hire you for the work afterwards?", a: "No. The plan is yours to use with any team." },
      { q: "Can you work with my existing agency?", a: "Yes. We can brief them and review their work against the plan." },
      { q: "Is the first call free?", a: "Yes. The first call is free; the audit and plan are quoted." },
    ],
    related: ["business-automation", "seo-google-business-profile", "performance-marketing"],
  },

  "seo-google-business-profile": {
    metaTitle: "SEO and Google Business Profile, Kullu | Xane Media",
    metaDescription:
      "Local SEO, AI search visibility and Google Business Profile management for businesses in Kullu, Manali and Himachal. Get found when people search.",
    h1: "Local SEO and Google Business Profile",
    sub: "We get your business found on Google Search, Google Maps and AI assistants when people nearby search for what you sell.",
    problem: {
      heading: "Customers search, and find someone else",
      body: "If your Google profile is incomplete or your site has no page for a service, people searching in Kullu or Manali see a competitor first.",
    },
    includes: {
      heading: "What SEO covers",
      items: [
        { title: "Google Business Profile", body: "Categories, services, photos, posts and review replies kept complete and current." },
        { title: "Service and location pages", body: "A page for each service and area you serve, written for real searches." },
        { title: "AI search visibility", body: "Clear facts and structured data so ChatGPT, Gemini and Perplexity can name you." },
        { title: "Monthly report", body: "Searches, calls, direction requests and rankings, in plain words." },
      ],
    },
    steps: {
      heading: "How we work on search",
      items: [
        { title: "Audit", body: "Your profile, site and competitors for the searches that matter." },
        { title: "Fix the basics", body: "Name, address and phone made identical everywhere, profile completed." },
        { title: "Build pages", body: "Service and location pages added where searches exist." },
        { title: "Report and repeat", body: "Monthly work on what the numbers show." },
      ],
    },
    tools: ["Google Business Profile", "Google Search Console", "Google Analytics", "Schema.org"],
    faqs: [
      { q: "How long until I see results?", a: "Profile fixes can show within weeks. New pages usually take a few months to rank." },
      { q: "Can you get us more reviews?", a: "We set up a simple way for happy customers to leave a review. We never buy or write reviews." },
      { q: "Do you guarantee first place on Google?", a: "No. Nobody can honestly guarantee a ranking. We report what changes each month." },
    ],
    related: ["web-development", "social-media", "performance-marketing"],
  },

  "performance-marketing": {
    metaTitle: "Meta ads and lead generation | Xane Media, Kullu",
    metaDescription:
      "Meta ads for local businesses in Himachal: campaigns planned, run and reported against leads and bookings, with tracking set up properly.",
    h1: "Meta ads and lead generation",
    sub: "We plan, run and report Meta ads on Facebook and Instagram, measured against the leads and bookings they bring.",
    problem: {
      heading: "Boosted posts and no leads",
      body: "Boosting a post buys likes from people who will never call. Campaigns built for leads, with tracking, show what each rupee brought back.",
    },
    includes: {
      heading: "What the service includes",
      items: [
        { title: "Campaign plan", body: "Audience, offer, budget and creative, agreed before spend starts." },
        { title: "Ads and creative", body: "Ad copy and visuals, made with our production team." },
        { title: "Tracking", body: "Pixel and Conversions API set up so leads and bookings are counted." },
        { title: "Reports", body: "Spend, leads and cost per lead, every month, in plain words." },
      ],
    },
    steps: {
      heading: "How a campaign runs",
      items: [
        { title: "Plan", body: "Goal, audience and budget for the month." },
        { title: "Build", body: "Ads, landing page and tracking." },
        { title: "Run and test", body: "Several versions run; the weaker ones are switched off." },
        { title: "Report", body: "What was spent and what came back." },
      ],
    },
    tools: ["Meta Ads Manager", "Meta Conversions API", "Instagram", "Facebook", "WhatsApp"],
    faqs: [
      { q: "What budget do I need?", a: "We suggest a starting budget on the call based on your area and offer. Ad spend is paid to Meta and is separate from our fee." },
      { q: "Can ads send people to WhatsApp?", a: "Yes. Click-to-WhatsApp ads often suit local businesses best." },
      { q: "Do you run Google Ads too?", a: "Our focus is Meta. We can set up Google Ads for search campaigns on request." },
    ],
    related: ["landing-pages", "social-media", "brand-production"],
  },

  "social-media": {
    metaTitle: "Social media management in Himachal | Xane Media",
    metaDescription:
      "Instagram content, reels and posting calendars for businesses in Kullu and Manali, planned and shot by Xane Media's production team.",
    h1: "Social media management for local brands",
    sub: "We plan, shoot and post your Instagram content each month, with reels made by our own production team in the valley.",
    problem: {
      heading: "Posting when someone remembers",
      body: "An account that posts twice a month and then goes silent tells customers the business is quiet too.",
    },
    includes: {
      heading: "What you get each month",
      items: [
        { title: "Content calendar", body: "A month of posts and reels planned around your offers and seasons." },
        { title: "Shoots and editing", body: "Our team shoots on location in Himachal and edits reels to post." },
        { title: "Posting and captions", body: "Scheduled posts with captions and hashtags written for your audience." },
        { title: "Monthly numbers", body: "Reach, followers and messages, with what to change next month." },
      ],
    },
    steps: {
      heading: "How a month runs",
      items: [
        { title: "Plan", body: "We agree the calendar with you at the start of the month." },
        { title: "Shoot", body: "One or more shoot days at your business." },
        { title: "Post", body: "Content goes out on schedule." },
        { title: "Review", body: "We look at the numbers and adjust the next plan." },
      ],
    },
    tools: ["Instagram", "Facebook", "Meta Business Suite", "Sony and DJI cameras"],
    faqs: [
      { q: "Do you reply to comments and messages?", a: "We can, or we route them to your team. We agree this up front." },
      { q: "Can you shoot outside Kullu?", a: "Yes, across Himachal and Punjab." },
      { q: "Which platforms do you manage?", a: "Mainly Instagram and Facebook." },
    ],
    related: ["brand-production", "performance-marketing", "branding-logo-design"],
  },

  "brand-production": {
    metaTitle: "Brand photo and video production | Xane Media",
    metaDescription:
      "Photo, video, reels and drone shoots for hotels, restaurants and brands across Himachal Pradesh and Punjab, by Xane Media's team in Kullu.",
    h1: "Brand photo and video production",
    sub: "We shoot photos, reels, brand films and drone footage for businesses across Himachal and Punjab, and deliver files ready for your website and ads.",
    problem: {
      heading: "Phone photos on a premium business",
      body: "Dark rooms and blurry plates make a good business look ordinary. Guests and customers decide from pictures before they ever call.",
    },
    includes: {
      heading: "What a shoot delivers",
      items: [
        { title: "Photography", body: "Rooms, food, products, people and exteriors, edited to one look." },
        { title: "Reels and short video", body: "Vertical edits ready for Instagram and ads." },
        { title: "Drone footage", body: "Aerial views of your property and its setting, where flying is allowed." },
        { title: "Brand films", body: "A longer film that tells what your business is and who it is for." },
      ],
    },
    steps: {
      heading: "How a shoot runs",
      items: [
        { title: "Shot list", body: "We agree what to shoot and how each file will be used." },
        { title: "Shoot day", body: "Our crew shoots on location with professional cameras and drones." },
        { title: "Edit", body: "Photos graded and videos cut to your formats." },
        { title: "Deliver", body: "Files delivered in sizes for web, social and print." },
      ],
    },
    tools: ["Sony Alpha cameras", "DJI drones", "Instagram Reels"],
    faqs: [
      { q: "Where do you shoot?", a: "Across Himachal Pradesh and Punjab." },
      { q: "Can you shoot in winter and snow?", a: "Yes. Snow season is often the best time for hotels in the valley." },
      { q: "Who owns the photos?", a: "You get full rights to use the delivered files for your business." },
    ],
    related: ["social-media", "branding-logo-design", "web-development"],
  },

  "branding-logo-design": {
    metaTitle: "Branding and logo design in Kullu | Xane Media",
    metaDescription:
      "Logos, colours, typefaces and brand guidelines for new and growing businesses in Himachal, designed by Xane Media in Kullu.",
    h1: "Branding and logo design",
    sub: "We design logos, colours and type for your business and put them in a short guide, so every sign, menu and post looks like the same brand.",
    problem: {
      heading: "A different look on every menu and sign",
      body: "When each printer and designer makes their own version, customers stop recognising you. A small set of rules keeps it consistent.",
    },
    includes: {
      heading: "What a brand project includes",
      items: [
        { title: "Logo", body: "A main logo with versions for signs, social icons and dark backgrounds." },
        { title: "Colours and type", body: "A palette and typefaces chosen for screens and print." },
        { title: "Brand guide", body: "A short document showing how to use it all." },
        { title: "Starter files", body: "Business cards, social templates and a letterhead." },
      ],
    },
    steps: {
      heading: "How branding runs",
      items: [
        { title: "Interview", body: "We learn your business, your customers and your competitors." },
        { title: "Directions", body: "Two or three design directions to choose from." },
        { title: "Refine", body: "We develop the chosen direction with your feedback." },
        { title: "Deliver", body: "Final files and the brand guide." },
      ],
    },
    faqs: [
      { q: "Can you refresh my existing logo?", a: "Yes. A refresh keeps what customers recognise and fixes what does not work." },
      { q: "Which files do I get?", a: "Vector and image files for print, web and social, plus the guide." },
      { q: "Can you apply the brand to my website?", a: "Yes. Our web team builds the site to the new brand." },
    ],
    related: ["brand-production", "web-development", "social-media"],
  },
};
