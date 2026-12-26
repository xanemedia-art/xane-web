# Product

<!-- impeccable:product-schema 1 -->

One codebase, two public products. Facts below were confirmed by the owner in conversation (Dec 2026).

## Platform

web

## Users

**Xane Media** (`xanemedia.consulting`)
- Owners and managers of small and mid-size businesses in Himachal Pradesh, Punjab and Utah (USA) who need a website, a CRM, a database, automation or a digital strategy, and want one team to build and run it.
- They arrive from Google, Google Maps, Instagram or a referral, usually on a phone, and decide whether to ask for a quote.

**Xane Experiences** (`experiences.xanemedia.consulting`)
- Owners and operators of hotels, boutique resorts, homestays, villas, restaurants and cafés in the Kullu–Manali region and wider Himachal.
- Their job: fill rooms and tables, get direct bookings, run operations with less effort. They are deciding whether to hand marketing, bookings or full management to an outside team.
- **Travellers are not the audience.** Xane Experiences does not sell packages, stays or trips to guests.

## Product Purpose

- **Xane Media:** win custom-quote enquiries for web development, CRM development, database management, custom apps, business automation, consulting, SEO and Google Business Profile, performance marketing, social media, brand photo/video production and branding.
- **Xane Experiences:** win partnership enquiries for 360° hotel and resort management, restaurant management, hotel and restaurant marketing, booking websites, hotel and restaurant automation, and hospitality shoots.
- Success = qualified enquiries in the admin inbox (and WhatsApp), and both sites ranking for local service searches.

## Positioning

- A Kullu-based team (est. 2020) that both builds the technology (websites, CRMs, databases, automation) and runs the hospitality operations, under one roof. Most local agencies do one or the other.
- Proven inside the valley's own hospitality market: Kailasha (Kasol), Fyra Group (Manali), Himalayan Kothi (Kais), Kriday Villa (Manali), The Aangan (Dobhi), IAT Himalaya.

## Operating Context

- Leads come in by WhatsApp (+91 76500 07000) first, then phone and email (xanemedia@gmail.com).
- Every engagement starts with a free call and ends in a **custom quotation**. No public prices.
- Office: 147/9 College Road, Dhalpur, Kullu, Himachal Pradesh 175101. Open 24 hours, by appointment. Google Business Profile connected (rating 4.3).
- Instagram: @xane.media, @xane.experiences. No YouTube.

## Capabilities and Constraints

- Next.js 16 (App Router), Tailwind v4, shadcn/ui, Supabase (Postgres, Auth, Storage), Vercel. One app, two hostnames via `src/proxy.ts`.
- Each service, industry, location and portfolio property has its own page.
- Leads table with row-level security: the public can only insert. Admin panel for leads and content.
- Email (Resend) is deliberately deferred to the final phase.
- Each site has **one theme only**. No light/dark switch.
- Name, address and phone must match the Google Business Profile exactly.

## Brand Commitments

- **Xane Media** logo: the supplied artwork, white with a red offset shadow. The site shows only the XANE MEDIA part; the tagline is left off because the source file misspells it "MANAGEMNT".
- **Xane Experiences** logo: "XΛNE" in thin black geometric caps over widely spaced "EXPERIENCES".
- Voice: plain, confident, specific. No "world-class" or "leading" claims.
- Owner-requested experience on Xane Media: liquid glass, custom cursor, hover and scroll effects, magnetic buttons, card tilt, one 3D scene (the night mountain opening takes this role). These are binding even where a skill's defaults say otherwise.

## Evidence on Hand

- **Headline number:** 100+ clients served across Xane Media and Xane Experiences (owner-confirmed).
- **Client permission:** every listed client has agreed to be shown (owner-confirmed).
- **Photos:** `public/images/clients/` holds real photos of Kriday Villa (Sony shoot), Fyra Group and Himalayan Kothi (their websites), and Kailasha, The Aangan, IAT Himalaya (their Instagram, 360–640 px). Generated Xane Media imagery in `public/images/`.
- **Not available, do not invent:** client testimonials or quotes (owner declined), case-study metrics, prices, awards.

## Product Principles

1. Every page ends in one clear way to start a conversation: a custom quote (Media) or a partner enquiry (Experiences).
2. Show the real work: real properties, real clients, real interfaces. No stock moods, no fabricated proof.
3. One page per service, so each can rank and each answers one owner's question.
4. Local and specific: Kullu, Manali, Himachal named plainly; the mountains are the context, not decoration.

## Accessibility & Inclusion

- WCAG 2.1 AA contrast, 44 px touch targets, keyboard access, visible focus, and all motion off under `prefers-reduced-motion`.
- Mobile-first: most visitors arrive on phones.
