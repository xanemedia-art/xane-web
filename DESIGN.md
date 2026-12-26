# Design System — Xane Web

Two sibling public brands, one Next.js 16 + Tailwind v4 codebase, routed by hostname in `src/proxy.ts`. Each site enforces **one fixed theme** (no light/dark toggle). Product truth and verified claims live in [`PRODUCT.md`](./PRODUCT.md).

---

## 1. Three-Layer Token Architecture (`src/app/globals.css`)

1. **Primitive (`--p-*`):** raw palette values, lit-panel hues (`sand`, `sky`, `sage`, `stone`), and Taste motion durations/curves (`--m-in: 150ms`, `--m-out: 120ms`, `--m-press: 90ms`, `--m-cycle: 3.2s`).
2. **Semantic (`@theme inline`):** brand-meaning aliases (`--color-void`, `--color-paper`, `--color-signal`, `--color-signal-hover`, `--color-signal-soft`, `--color-wa`, `--color-snow`, `--color-pine`, `--color-pine-soft`, `--color-copper`, `--color-copper-deep`, `--color-night`, `--color-ink-soft`).
3. **Component / Surface (`[data-site="media"]` / `[data-site="experiences"]`):** shadcn semantic tokens, themed `caret-color`, `scrollbar-color`, `::selection`, and instant 2px `:focus-visible` rings.

Raw hex codes belong **only** in Layer 1 of `src/app/globals.css` (and `simple-icons` official brand SVG definitions in `src/components/BrandLogo.tsx`).

---

## 2. Xane Media (`xanemedia.consulting`) — Architectural Signal

- **Surface:** Obsidian dark (`--p-obs-950` `#060607`, `--p-obs-900` `#0d0e11`, `--p-obs-850` `#141517`, `--p-bone-50` `#f4f3ef`, `--p-slate-400` `#9da3ad`, `--p-crimson-500` `#ff3131`, the red in the logo file).
- **Typography:**
  - Display / Headings: **`Archivo`** in its wide cut (`font-stretch: 122%`, set on `.font-display`), echoing the wide, heavy logo
  - Body / UI: **`Archivo`** at normal width
  - Logo: the supplied artwork (`public/images/brand/xane-media-mark.png`, via `Logo.tsx`). Never typed, redrawn, recoloured or animated.
  - Code / data / URLs only: **`JetBrains Mono`**
- **Architecture Diagram (`FlowDiagram.tsx`):** Taste `bowtie-events` + `lanes-agent` HTML-over-SVG layout — crisp DOM nodes with official `simple-icons` marks on light tiles, hairline rounded cubic rails, gradient comet trails on a single `3.2s` staggered loop, interactive path highlight on hover/focus, and a `32px` Pause/Play disc. Mobile (`<768px`) renders a clean static vertical stack.
- **Hero (`MediaHero.tsx`):** Night ridge with red network lights (`hero-mountains.jpg`). GSAP lights the ridge once on load and runs a light down it on scroll. AI-made atmosphere: never present it as a real place.
- **Client work (`ClientWork.tsx`):** Real photographs straight after the hero. Kriday Villa, Fyra Group and Himalayan Kothi run large; clients with 360-640 px files stay small.
- **Service screens (`Screens.tsx`, mapped in `src/content/media-groups.ts`):** One white screen per service on the black page, captioned "Sample screen". No speeds, results, ratings or client names inside a screen. Photographs appear on service pages only where they show that exact work.
- **Red gradient (owner request, keep it small):** `.red-end` on the last word of the opening and closing headlines (`RedEnd` in `Kit.tsx`), a faint glow behind the peak, a low glow under the closing call to action, and one faint corner glow at the top of inner pages. Nowhere else.
- **Buttons:** Black text on red (5.7:1). White on red is only 3.7:1, so it is not used for text.
- **Labels:** Sentence case. No uppercase code-style labels, and numbers only on real steps.

---

## 3. Xane Experiences (`experiences.xanemedia.consulting`) — Alpine Sanctuary

- **Surface:** Warm limestone light (`--p-linen-50` `#f6f3ee`, `--p-linen-0` `#fdfcfa`, `--p-pine-900` `#172b22`, `--p-pine-950` `#0e1a15` footer, `--p-copper-700` `#7a4416` WCAG AA+ accents).
- **Typography:**
  - Display / Headings: **`Fraunces`** (`300–600`, light for large headings, `400` on cards and questions; italic for step numbers)
  - Body / UI: **`DM Sans`** (`300–600`)
- **Hero (`MountainHero.tsx`):** Full-bleed golden-sunrise Kathkuni lodge photograph (`exp-hero.jpg`) with gentle pointer drift and frosted property-type enquiry dock.
- **Photography (`src/content/exp-visuals.ts`):** Clean high-res real client photos (`kriday-*`, `fyra-*`, `kothi-kathkuni.jpg`) lead the portfolio; bespoke editorial photographs cover all 8 service pages uniquely (no duplicate or captioned IG shots on heroes/service pages).

---

## 4. Shared Craft Rules (Taste + Impeccable + Brand Icons)

- **Zero eyebrow/kicker labels above headings** (`craft-floor.md` ban).
- **Zero scroll-hidden opacity traps:** `Reveal.tsx` renders visible at rest; `Lenis` smooth scroll is retired for crisp native scrolling.
- **Motion discipline:** One library per effect. GSAP + ScrollTrigger: the Xane Media hero and the `FlowDiagram` route lighting. Motion: switching service screens. CSS: page entrance (`.page-in`), hover and press (`--m-in`/`--m-out`/`--m-press`), `2px` card lift, diagram comets with a pause button. With `prefers-reduced-motion` every page is fully visible and still; never render a page hidden and rely on JavaScript to reveal it.
- **Always-open FAQ lists:** Scannable `<dl>` Q&A layout on both homepages and inner templates (`Faqs`).
- **Official brand icons:** All third-party tools/platforms render authentic `simple-icons` SVGs via `src/components/BrandLogo.tsx` (zero fake approximations or emojis).
