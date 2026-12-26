# Xane Media redesign: night mountains

Status: approved and built on 2026-12-26. Branch: `redesign/night-mountains`. Nothing is deployed until the owner says so.

## Why
The live site uses an imitation of the logo, a generic concrete hero and near-identical desk photos. Visitors are business owners, mostly on phones, deciding whether to ask for a quote. The site should look like the logo (black, white, red), feel Himalayan, and prove itself with real client work and real-looking product screens.

## Decided by the owner
- Night mountain image with red network points at the top; real client photos directly below.
- Supplied logo artwork, never redrawn or restyled.
- Use GSAP, Taste Skill, shadcn/ui, Motion and Graphify, alongside Impeccable and UI/UX Pro Max.

## Approaches considered
1. **Night mountains with one scroll scene (picked).** Closest to the logo. The image is AI-made, so it is atmosphere only, never presented as a real place or client.
2. Client photo hero. Stronger proof, but reads as a hotel company.
3. Mountains with scroll effects in every section. Slower on phones and harder to read; rejected.

## What each tool does
| Tool | Job here | Not used for |
|---|---|---|
| GSAP + ScrollTrigger | The homepage mountain scene, and lighting up the CRM diagram on scroll | Menus, hovers, inner pages |
| Motion | Service screen switching, menu and small state changes | Scroll scenes |
| shadcn/ui | Mobile menu, questions list (the quote form keeps its own fields) | Marketing layout |
| Taste Skill | Layout and wording rules, final browser check | Replacing the brand's own look |
| Impeccable, UI/UX Pro Max | Contrast, spacing, accessibility and phone checks | |
| Graphify | Finding what each change affects | |

One library per effect: the hero moves from Motion to GSAP, so nothing is animated twice.

## Homepage, top to bottom
1. **Opening.** Mountain image, current headline and buttons on the left, peak on the right. On load the red points light up along the ridge once. On scroll the image drifts and the lights travel down the ridge. On phones the image is cropped to the peak and does not pin the page.
2. **Client work.** Kriday Villa, Fyra Group and Himalayan Kothi large; Kailasha, The Aangan and IAT Himalaya smaller, because their files are only 360-640 px wide.
3. **Services.** The four groups stay. The desk photo beside them becomes a screen that changes with the group: website, CRM, Google listing, brand shoot photo.
4. **We build the system and run it.** Existing CRM diagram; its lines light up in order as it scrolls into view.
5. **How we work.** Same four steps; numbers stay because order matters.
6. **Founder.** Text only until a portrait arrives; empty stool photo removed.
7. **Questions.** Unchanged content.
8. **Closing call to action**, then the footer with the real logo.

## Logo
- Black background removed; checked pixel for pixel against the original on black.
- XANE MEDIA mark only, in the header, phone menu, footer, browser icon and search data. The tagline is left off because the file spells it "MANAGEMNT".
- The hover glitch, imitation font and giant faded footer name are removed.

## Other pages
- 14 service pages: photos no longer shared between unrelated services; each opens with a screen that fits it. Any figures shown on screens are clearly sample content.
- About: no stool photo. Work: Kriday Villa leads instead of the small Kailasha image.
- Small uppercase code-style labels and decorative numbers removed.
- New link preview image without the AI watermark.
- Xane Experiences keeps its current look.

## Build order
1. Logo files, header, footer, icons, link preview image.
2. Homepage opening scene.
3. Client work section and Work page.
4. Service screens, homepage services, services hub and 14 service pages.
5. Diagram scroll lighting, founder section, About page, label clean-up.
6. Checks, then DESIGN.md and PRODUCT.md updated to match.

Each step is one commit, so any step can be undone alone.

## Done means
- Types, lint and production build pass.
- Home, services, one service page, work, one client page, about and quote checked at 375 px and 1440 px: no sideways scroll, no overlap, no console errors.
- Text contrast at least 4.5:1, touch targets 44 px, keyboard focus visible.
- With reduced motion on, everything is visible and still.
- The hero text does not wait for GSAP to load.
- Xane Experiences home looks the same as before, compared by screenshot.

## Not included
Going live, new page copy, invented reviews or results, changes to Xane Experiences.

## Needed from the owner (none of it blocks the build)
- A portrait of Shalimar Sharma.
- Larger originals for Kailasha, The Aangan and IAT Himalaya.
- A logo file with "MANAGEMENT" spelled correctly, if the tagline should appear.

## Builder's calls
- Hero file: `Starlit Mountain Network-2.png`, because its peak sits on the right, clear of the headline.
- The unused 3D ridge component stays in the code, unused. PRODUCT.md asks for one 3D scene; the mountain scene takes that role.
