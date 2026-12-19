/**
 * Exports every page's copy to Markdown for review (COPY_REVIEW.md) and one
 * HTML file per page into .copy-lint/ for Taste's copy-lint.mjs.
 * Run: node scripts/export-copy.ts
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { mediaServiceCopy } from "../src/content/copy/media-services.ts";
import { mediaHome, mediaProcess, mediaFaqs, mediaIndustryCopy, mediaLocationCopy, mediaPages, mediaMicro } from "../src/content/copy/media-pages.ts";
import { expHome, expProcess, expFaqs, expServiceCopy, expAudienceCopy, expPortfolioCopy, expPages } from "../src/content/copy/experiences.ts";
import { privacy, terms, refunds } from "../src/content/copy/legal.ts";

type Page = { site: "Xane Media" | "Xane Experiences"; url: string; title: string; h1: string; blocks: { h?: string; p?: string; list?: string[] }[] };
const pages: Page[] = [];

const svc = (site: Page["site"], base: string, slug: string, c: (typeof mediaServiceCopy)[string]): Page => ({
  site, url: `${base}/services/${slug}`, title: c.metaTitle, h1: c.h1,
  blocks: [
    { p: c.sub },
    { h: c.problem.heading, p: c.problem.body },
    { h: c.includes.heading, list: c.includes.items.map((i) => `**${i.title}:** ${i.body}`) },
    { h: c.steps.heading, list: c.steps.items.map((i) => `**${i.title}:** ${i.body}`) },
    ...(c.tools ? [{ h: "Tools we use", p: c.tools.join(", ") }] : []),
    { h: "Questions", list: c.faqs.map((f) => `**${f.q}** ${f.a}`) },
    { p: `Search description: ${c.metaDescription}` },
  ],
});

// ---- Xane Media
pages.push({
  site: "Xane Media", url: "/", title: mediaHome.metaTitle, h1: mediaHome.h1,
  blocks: [
    { p: `${mediaHome.eyebrow}. ${mediaHome.sub}` }, { p: `Buttons: ${mediaHome.primary} · ${mediaHome.secondary}` },
    { h: mediaHome.services.heading, p: mediaHome.services.body },
    { h: mediaHome.difference.heading, p: mediaHome.difference.body },
    { h: mediaProcess.heading, list: mediaProcess.items.map((i) => `**${i.title}:** ${i.body}`) },
    { h: mediaHome.clients.heading, p: mediaHome.clients.body },
    { h: mediaHome.about.heading, p: mediaHome.about.body },
    { h: "Questions", list: mediaFaqs.map((f) => `**${f.q}** ${f.a}`) },
    { h: mediaHome.close.heading, p: mediaHome.close.body },
  ],
});
for (const [slug, c] of Object.entries(mediaServiceCopy)) pages.push(svc("Xane Media", "", slug, c));
for (const [slug, c] of Object.entries(mediaIndustryCopy))
  pages.push({ site: "Xane Media", url: `/industries/${slug}`, title: c.h1, h1: c.h1, blocks: [{ p: c.sub }, { h: "What these businesses need", list: c.needs.map((i) => `**${i.title}:** ${i.body}`) }] });
for (const [slug, c] of Object.entries(mediaLocationCopy))
  pages.push({ site: "Xane Media", url: `/locations/${slug}`, title: c.h1, h1: c.h1, blocks: [{ p: c.sub }, { p: c.body }] });
for (const [key, c] of Object.entries(mediaPages))
  pages.push({ site: "Xane Media", url: `/${key}`, title: c.metaTitle, h1: c.h1, blocks: [{ p: c.sub }, ...(c.sections ?? []).map((s) => ({ h: s.heading, p: s.body, list: s.items?.map((i) => `**${i.title}:** ${i.body}`) }))] });
pages.push({ site: "Xane Media", url: "(404 and form messages)", title: "Microcopy", h1: mediaMicro.notFoundH1, blocks: [{ p: mediaMicro.notFoundBody }, { list: [mediaMicro.formSent, mediaMicro.formErrorName, mediaMicro.formErrorBusiness] }] });

// ---- Xane Experiences
pages.push({
  site: "Xane Experiences", url: "/", title: expHome.metaTitle, h1: expHome.h1,
  blocks: [
    { p: `${expHome.eyebrow}. ${expHome.sub}` }, { p: `Buttons: ${expHome.primary} · ${expHome.secondary}` },
    { h: expHome.services.heading, p: expHome.services.body },
    { h: expHome.portfolio.heading, p: expHome.portfolio.body },
    { h: expHome.difference.heading, p: expHome.difference.body },
    { h: expProcess.heading, list: expProcess.items.map((i) => `**${i.title}:** ${i.body}`) },
    { h: "Questions", list: expFaqs.map((f) => `**${f.q}** ${f.a}`) },
    { h: expHome.close.heading, p: expHome.close.body },
  ],
});
for (const [slug, c] of Object.entries(expServiceCopy)) pages.push(svc("Xane Experiences", "", slug, c));
for (const [slug, c] of Object.entries(expAudienceCopy))
  pages.push({ site: "Xane Experiences", url: `/for/${slug}`, title: c.h1, h1: c.h1, blocks: [{ p: c.sub }, { h: "What these properties need", list: c.needs.map((i) => `**${i.title}:** ${i.body}`) }] });
for (const [slug, c] of Object.entries(expPortfolioCopy))
  pages.push({ site: "Xane Experiences", url: `/portfolio/${slug}`, title: slug, h1: slug, blocks: [{ p: c.intro }, { list: c.facts }] });
for (const [key, c] of Object.entries(expPages))
  pages.push({ site: "Xane Experiences", url: `/${key}`, title: c.metaTitle, h1: c.h1, blocks: [{ p: c.sub }, ...(c.sections ?? []).map((s) => ({ h: s.heading, p: s.body }))] });

// ---- Legal (shared)
for (const [key, d] of Object.entries({ privacy, terms, refunds }))
  pages.push({ site: "Xane Media", url: `/${key} (both sites)`, title: d.title, h1: d.title, blocks: [{ p: d.intro }, ...d.sections.map((s) => ({ h: s.heading, p: s.body }))] });

// ---- Markdown review file
const md: string[] = ["# Copy for review: Xane Media and Xane Experiences", "", `Generated from src/content/copy. ${pages.length} pages.`, ""];
let site = "";
for (const p of pages) {
  if (p.site !== site) { site = p.site; md.push(`---`, ``, `# ${site}`, ``); }
  md.push(`## ${p.url}`, ``, `**Title:** ${p.title}  `, `**H1:** ${p.h1}`, ``);
  for (const b of p.blocks) {
    if (b.h) md.push(`### ${b.h}`, ``);
    if (b.p) md.push(b.p, ``);
    if (b.list) md.push(...b.list.map((l) => `- ${l}`), ``);
  }
}
writeFileSync("COPY_REVIEW.md", md.join("\n"));

// ---- HTML per page for copy-lint
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\*\*/g, "");
rmSync(".copy-lint", { recursive: true, force: true });
mkdirSync(".copy-lint", { recursive: true });
pages.forEach((p, i) => {
  const body = p.blocks.map((b) => [b.h ? `<h2>${esc(b.h)}</h2>` : "", b.p ? `<p>${esc(b.p)}</p>` : "", b.list ? `<ul>${b.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""].join("")).join("\n");
  const name = `${String(i).padStart(3, "0")}-${p.site === "Xane Media" ? "media" : "exp"}-${p.url.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "home"}.html`;
  writeFileSync(`.copy-lint/${name}`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(p.title)}</title><meta property="og:site_name" content="${p.site}"></head><body><main><h1>${esc(p.h1)}</h1>\n${body}</main></body></html>`);
});
console.log(`Exported ${pages.length} pages.`);
