# Xane Media + Xane Experiences: Master Plan

**Status:** v2, updated with your answers · 17 Dec 2026
**Goal:** two full-stack, multi-page websites, one codebase:

| Site | Domain | Sells | Theme |
|---|---|---|---|
| **Xane Media** | `xanemedia.consulting` | Web development, CRMs, databases, automation, consulting, brand production | One theme: dark ("Signal": black, white, red `#FF2E2E`) |
| **Xane Experiences** | `experiences.xanemedia.consulting` | **B2B only:** hotel, resort and restaurant management, marketing and automation, sold to owners. No packages or bookings sold to travellers. | One theme: light ("Altitude": snow, stone, pine, copper) |

Every page and every service has its own URL. Leads, enquiries and content live in a real database with an admin panel.

---

## Part 1. The four repos: what each one gives us

### 1. UI UX Pro Max (`nextlevelbuilder/ui-ux-pro-max-skill`)
A searchable design knowledge base with a Python search tool and no extra dependencies.

| What's inside | How we use it |
|---|---|
| 80 UI styles, 194 product palettes, 74 font pairings, 141 UX rules, 105 icons, 20 GSAP motion presets, 25 chart types, 23 tech stacks | Check our colours, fonts and motion against its rules |
| `search.py --design-system --persist` writes `design-system/<project>/MASTER.md` plus per-page override files, and exports tokens (`--tokens css` / `dtcg`) | **One MASTER.md per brand** (`xane-media`, `xane-experiences`) and page overrides (home, service, package, admin) |
| Priority checklist: 1 accessibility → 2 touch → 3 performance → 4 style → 5 responsive → 6 type & colour → 7 animation → 8 forms → 9 navigation → 10 charts | Pre-delivery checklist on every page |
| Sub-skills: `design-system` (3-layer tokens: primitive → semantic → component), `ui-styling` (shadcn + Tailwind), `brand` (voice and identity), `banner-design` (social, ads, hero banners), `design` (logos, identity kit), `slides` | Tokens and the admin UI; brand voice; social and OG banners; logo clean-up |
| `--stack nextjs` / `--stack shadcn` guidance | Implementation details for our stack |

### 2. Taste Skill (`Leonxlnx/taste-skill`, v2.5.1 "anti-slop frontend")
Opinionated rules for building company sites "at the level of figma.com and x.ai", with scripts that check the result in a real browser.

| What's inside | How we use it |
|---|---|
| **Kind of business decides everything:** software / product / service / place | Xane Media = **service with a tech subject** (allowed one 3D effect + tech moments). Xane Experiences = **service to hospitality owners**: the properties' real photographs lead, no shaders |
| Page plans by kind, section library, "one section per screen", equal edges, hero entrance (`data-enter`), 1–2 "dealt moments" a page | Page structure for every template |
| Copy layer: write all copy first, h1 names the category and the buyer, a noun in every heading, buttons = verb + object, `copy-lint.mjs` | All copy written before code, then linted |
| Motion layer: card lift 2px, photo zoom 1.02–1.03, buttons step and press, underlines draw | Hover and press states site-wide |
| Scripts: `gate.mjs` (finish gate at 1440/1024/768/390), `photos.mjs`, `icons.mjs` (real product icons), `perf.mjs`, `consistency.mjs`, `moments.mjs`, `start.mjs deal` (palette + font pairing per trade) | Browser gate before every page ships; real tool icons on the tech pages (Next.js, Supabase, WhatsApp, Google) |
| Effects, scenes, diagrams (hub with branches, pulse lanes), backgrounds | Diagram cards for CRM/automation pages; one WebGL scene on Xane Media only |

**Where Taste conflicts with your brief, your brief wins** (Impeccable says the same: "The brief wins"):
- Taste bans card tilt and says contacts go on `.example` with no real phone. That rule exists for demo pages. We keep real contacts, and we keep the tilt and the custom cursor on Xane Media because you asked for them.
- Taste wants no WebGL on a place. Xane Experiences keeps its CSS mountain parallax but no 3D canvas: photographs lead there.

### 3. Impeccable (`pbakaus/impeccable`, v4.13)
A design-director workflow: plan, build, then review with scored critiques and a deterministic slop detector (63 rules, no API key).

| Command | When we run it |
|---|---|
| `init` | Once: writes `PRODUCT.md` (who it's for, what it must do, constraints) |
| `shape` → new-work | Before each new template: plans UX and UI, then builds |
| `document` / `extract` | After the first templates: writes `DESIGN.md` and extracts reusable tokens and components |
| `critique` | After each template: heuristic score and ranked fixes |
| `audit` | Before launch: accessibility, performance, theming, responsive (P0–P3) |
| `polish`, `harden`, `optimize`, `adapt` | Final pass; forms and edge cases; speed; phone and tablet |
| `animate`, `delight`, `bolder`/`quieter`, `typeset`, `layout`, `colorize`, `clarify` | Targeted fixes when a page feels flat, loud or unclear |
| `live` / `generate` | Pick an element in the browser and generate variants to choose from |
| Modes: **Persuade** (marketing pages), **Operate** (admin), **Read** (blog, legal), **Experience** (galleries) | Each page is tagged with its mode |
| Helper agents: asset producer, documenter, finish reviewer, motion reviewer | Reviews before each checkpoint |

### 4. shadcn/ui (`shadcn-ui/ui`)
The component library itself. It's open code: the components are copied into our project and restyled to each brand.

| Group | Components we'll use |
|---|---|
| Navigation | `navigation-menu` (mega menu for Services), `breadcrumb`, `sheet` (mobile menu), `menubar`, `pagination` |
| Content | `card`, `accordion` (FAQs), `tabs`, `carousel` (stay galleries), `aspect-ratio`, `avatar`, `badge`, `hover-card`, `separator`, `tooltip`, `scroll-area` |
| Forms | `form`, `field`, `input`, `input-group`, `textarea`, `select`, `native-select`, `radio-group`, `checkbox`, `toggle-group` (service picker), `calendar` (trip dates), `combobox`, `input-otp`, `label`, `slider` (budget) |
| Feedback | `sonner` (toasts), `alert`, `dialog`, `alert-dialog`, `drawer`, `progress` (multi-step quote), `skeleton`, `spinner`, `empty` |
| Admin | `sidebar` (blocks 01–16), `dashboard-01` block, `table`, `chart`, `command` (search), `dropdown-menu`, `context-menu`, `resizable`, `kbd`, `switch`, `login-0x` blocks |

---

## Part 2. Stack (full-stack)

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 16** (App Router, Server Components, Server Actions, `proxy.ts`) | Every page is server-rendered and readable by Google and AI search |
| UI | **shadcn/ui** + **Tailwind v4** + `lucide` icons | Accessible components we own and can restyle |
| Motion | **Motion** (Framer Motion), **Lenis** smooth scroll, GSAP presets from UI UX Pro Max where needed | Scroll reveals, page transitions, magnetic buttons |
| 3D | **React Three Fiber** (Xane Media hero only, lazy-loaded) | One WebGL scene, per Taste's rule |
| Database + Auth + Storage | **Supabase** (Postgres, Row Level Security, Auth, Storage) | Leads, enquiries, content, images, admin login |
| Email | **Resend**, added last (Phase 10) | New-lead emails; until then every lead lands in the admin inbox |
| Forms | React Hook Form + **Zod** validation, Server Actions, honeypot + rate limit | Real form handling with spam protection |
| Hosting | **Vercel** (already connected) | Preview link on every change; both domains on one project |
| Two domains, one app | `proxy.ts` reads the hostname: `experiences.` → `/(experiences)` routes, anything else → `/(media)` routes | One codebase, two sites, shared admin and database |
| SEO | Metadata API, JSON-LD (`ProfessionalService`, `Service`, `LodgingBusiness`, `TouristTrip`, `FAQPage`, `BreadcrumbList`), `sitemap.ts`, `robots.ts`, dynamic OG images | Rich results; matches the Google Business Profile |
| Analytics | Vercel Analytics + Speed Insights | Visits and Core Web Vitals |

---

## Part 3. Sitemap: every page

### Xane Media (`xanemedia.consulting`)

| Page | URL | Mode |
|---|---|---|
| Home | `/` | Persuade |
| Services hub | `/services` | Persuade |
| **Service pages (one each)** | `/services/[slug]` | Persuade |
| Work (case studies) | `/work` and `/work/[slug]` | Experience |
| Industries | `/industries/[slug]`: hospitality, retail, healthcare and clinics, education, real estate | Persuade |
| Locations | `/locations/[slug]`: kullu, manali, mandi, himachal-pradesh, punjab, utah-usa | Persuade |
| Process | `/process` | Read |
| About | `/about` (founder card with photo slot) | Read |
| Get a quote (multi-step) | `/quote` | Operate |
| Contact | `/contact` (map, WhatsApp, call, email, hours) | Operate |
| Blog | `/blog` and `/blog/[slug]` | Read |
| FAQ | `/faq` | Read |
| Legal | `/privacy`, `/terms`, `/refunds` | Read |
| Thank you / 404 | `/thank-you`, `not-found` | n/a |

**Service pages** (from your Google Business Profile service list), each with the same template:

| # | Slug | Service |
|---|---|---|
| 1 | `web-development` | Website design and development |
| 2 | `ecommerce-websites` | E-commerce websites |
| 3 | `landing-pages` | Landing pages for ads |
| 4 | `website-maintenance-hosting` | Website maintenance and hosting |
| 5 | `crm-development` | CRM development |
| 6 | `database-management` | Database design and management |
| 7 | `custom-apps` | Custom web and mobile apps |
| 8 | `business-automation` | WhatsApp, lead and workflow automation |
| 9 | `consulting` | Digital and growth consulting |
| 10 | `seo-google-business-profile` | SEO, AI search and Google Business Profile |
| 11 | `performance-marketing` | Meta ads and lead generation |
| 12 | `social-media` | Social media management |
| 13 | `brand-production` | Brand photo and video shoots |
| 14 | `branding-logo-design` | Branding and logo design |

**Service page template:** hero (problem → promise) · what you get · how it works (4 steps) · diagram card (hub/lanes from Taste) · related work · tools we use (real icons) · FAQs (6–8, `FAQPage` schema) · related services · "Get a quote for this service" (form preselects the service).

### Xane Experiences (`experiences.xanemedia.consulting`)
Sold **to hotel, resort and restaurant owners only**. Travellers are not the audience: no packages, no trip booking.

| Page | URL | Mode |
|---|---|---|
| Home | `/` (what we run for owners, properties we manage, results, partner CTA) | Persuade |
| Services hub | `/services` | Persuade |
| **Service pages (one each)** | `/services/[slug]` (below) | Persuade |
| Portfolio: properties we work with | `/portfolio` and `/portfolio/[slug]`: kriday-villa, himalayan-kothi, fyra-group, kailasha, the-aangan, iat-himalaya | Experience |
| Who we work with | `/for/[slug]`: boutique-hotels, resorts, homestays-villas, restaurants-cafes | Persuade |
| How it works | `/process` (audit → plan → takeover → monthly reporting) | Read |
| About | `/about` | Read |
| Partner with us (owner enquiry) | `/partner` (property name, type, rooms or covers, location, what you need) | Operate |
| Contact | `/contact` | Operate |
| Insights | `/insights` and `/insights/[slug]` (articles for owners) | Read |
| Legal | `/privacy`, `/terms` | Read |

**Service pages:**

| # | Slug | Service |
|---|---|---|
| 1 | `hotel-resort-management` | 360° hotel and resort management |
| 2 | `restaurant-management` | Restaurant and café management |
| 3 | `hotel-marketing` | Hotel marketing (social, Google, OTA listings) |
| 4 | `restaurant-marketing` | Restaurant marketing |
| 5 | `booking-websites` | Booking websites and direct bookings |
| 6 | `hotel-automation` | Hotel automation (WhatsApp check-in, reviews, follow-ups) |
| 7 | `restaurant-automation` | Restaurant automation (QR menus, orders, reservations) |
| 8 | `hospitality-shoots` | Hospitality photo and video shoots |

### Admin (shared, private)
`/admin` (Supabase Auth login) · **Leads inbox** (Media quotes + Experiences partner enquiries + contact messages, status: new → contacted → quoted → won/lost, notes, CSV export) · **Content** (services, case studies, portfolio properties, posts, FAQs) · **Media library** (Supabase Storage) · **Settings** (contact details, which client logos show).

---

## Part 4. Database (Supabase)

| Table | Holds |
|---|---|
| `leads` | Every form: site (media/experiences), type (quote / partner / contact), name, phone, email, business or property, property type, rooms or covers, services[], budget, message, source page, UTM, status, notes |
| `services` | Slug, brand, title, summary, body (MDX), FAQs (JSON), SEO fields, order, published |
| `case_studies` | Client, slug, brand, problem, work, results, images, published (no client quotes) |
| `properties` | Portfolio: slug, name, type, location, what we do for them, gallery, Instagram, website |
| `posts`, `faqs` | Blog / insights articles and FAQs |
| `media` | Storage path, alt text, credit, brand |
| `profiles` | Admin users (you and your team) |

Row Level Security: the public can **insert** leads only; only signed-in admins can read leads or edit content. Published content is public read.

---

## Part 5. How the skills run, in order

```
1. Impeccable init           → PRODUCT.md (one per brand)
2. UI UX Pro Max             → design-system/xane-media/MASTER.md + tokens.css
                               design-system/xane-experiences/MASTER.md + tokens.css
                               page overrides: home, service, portfolio, partner, admin
3. Taste Skill copy layer    → all copy written in content/*.md first, linted (copy-lint.mjs)
4. Taste page plans          → one line per section, its picture, its moment
5. Impeccable shape          → UX plan per template, then build
6. Build with shadcn/ui      → components restyled to each MASTER.md
7. Impeccable critique       → after each template; fix the ranked issues
8. Taste gate.mjs            → browser gate at 1440 / 1024 / 768 / 390
9. UI UX Pro Max checklist   → accessibility, touch, performance, forms
10. Impeccable audit + polish → before launch (P0–P1 must be zero)
```

---

## Part 6. Build phases, with a checkpoint at each

| Phase | Delivers | You check |
|---|---|---|
| **0. Setup** | Install the 3 skills into the project (after reading their scripts and hooks), shadcn init, Supabase project, Vercel project, `proxy.ts` two-domain routing | A Vercel preview link opens both sites |
| **1. Foundations** | PRODUCT.md ×2, MASTER.md ×2, tokens, fonts, header/footer/mega-menu, cursor, smooth scroll, motion layer | Design system preview pages |
| **2. Copy** | All page and service copy in `content/`, linted | Read and approve the words |
| **3. Media templates** | Home, Services hub, Service template (built with 1 service, then all 14), Quote flow, Contact | Click-through preview |
| **4. Media remaining** | Work, Industries, Locations, About, Process, FAQ, Blog, Legal | Preview |
| **5. Experiences templates** | Home, Services hub, Service template, Portfolio template, Partner form | Preview |
| **6. Experiences remaining** | All 8 service pages, all 6 portfolio pages, Who-we-work-with, Process, About, Insights, Legal | Preview |
| **7. Backend** | Leads table + Server Actions + spam protection, WhatsApp alert link, admin login, leads inbox, content editor | Submit a test lead; see it in admin |
| **8. SEO** | Schema on every template, sitemaps, robots, OG images, redirects from old URLs (Netlify, xanem.eu.cc) | Rich-results test |
| **9. QA** | Impeccable audit + critique, Taste gate, UI UX Pro Max checklist, Lighthouse ≥ 90 on phone | Final review |
| **10. Email + launch** | Resend lead emails (left to the end, as you asked), connect domains on Vercel, DNS at your registrar, update Google Business Profile link, both Instagram bios | Go live |

---

## Part 7. Assets: what we have, what we need

| Asset | Status |
|---|---|
| Xane Media and Xane Experiences logos | ✅ have; redraw as SVG (fix "MANAGEMNT" typo) |
| Xane Media images (hero, web, CRM, automation, founder silhouette, OG) | ✅ have (Nano Banana) |
| Client photos: Kriday Villa (Sony shoot), Fyra Group and Himalayan Kothi (their websites) | ✅ `public/images/clients/` |
| Client photos: Kailasha, Himalayan Kothi, The Aangan, IAT Himalaya (Instagram) | ✅ 10 clean shots in `public/images/clients/`, but only 360–640 px wide (Instagram's public size). Fine for cards; for big heroes, ask each client for 2–3 originals |
| Headline number | ✅ **100+ clients served** across Xane Media and Xane Experiences |
| Client permission to be shown | ✅ confirmed by you for every client |
| Client quotes / testimonials | ❌ not used (your call). Google reviews can be linked instead |
| Service page imagery (22 pages, 42 images + 4 extra) | ⏳ prompts ready in `IMAGE_PROMPTS.md` |
| Founder photo | ⏳ you'll send; placeholder until then |
| Resend | ⏳ at the end |
| Supabase and Vercel projects; DNS access at your registrar | ⏳ your OK at Phase 0; DNS at launch |

## Part 8. Rules for the whole build
- No invented stats, logos or reviews. The one headline number is "100+ clients", as you confirmed.
- No public prices: every CTA leads to a custom quote or a trip enquiry.
- Name, address and phone match the Google Business Profile exactly on every page.
- One theme per site. No light/dark switch.
- Every page works at 390 px, meets WCAG AA contrast, and turns motion off for reduced-motion users.
- Skill scripts and hooks are read before they're enabled; nothing auto-runs without your OK.

---

## Phase status (updated 20 Dec 2026)
- Done: 0 Setup, 1 Foundations, 2 Copy, 3 Media templates, 4 Media remaining, 5 Experiences templates, 6 Experiences remaining (about, contact with PartnerForm, process, insights empty state, /for hub + 4 pages, privacy/terms via ExpLegal).
- Phases 5 and 6 are pushed to GitHub but not yet deployed to Vercel. Awaiting owner approval of Phase 6.
- Next: 7 Backend/admin.
- Known: some Instagram client photos have captions baked in (kothi-glasshouse, kailasha-night-dining, kailasha-riverside-dinner) or are low-res (361x640); avoid them as large images. Dev logs an `instant-shell-url-data` warning on every [slug] route (params read outside Suspense).
