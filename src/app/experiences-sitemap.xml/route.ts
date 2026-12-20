import { experiencesAudiences, experiencesServices, portfolio } from "@/content/sitemap";
import { site } from "@/lib/site";

/** Dedicated XML sitemap for Xane Experiences (experiences.xanemedia.consulting). */
export function GET() {
  const base = site.experiencesUrl;
  const lastmod = new Date().toISOString();

  const urls: { loc: string; priority: string; changefreq: string }[] = [
    { loc: `${base}/`, priority: "1.0", changefreq: "weekly" },
    { loc: `${base}/services`, priority: "0.95", changefreq: "weekly" },
    { loc: `${base}/portfolio`, priority: "0.9", changefreq: "monthly" },
    { loc: `${base}/for`, priority: "0.85", changefreq: "monthly" },
    { loc: `${base}/partner`, priority: "0.9", changefreq: "monthly" },
    { loc: `${base}/process`, priority: "0.7", changefreq: "monthly" },
    { loc: `${base}/about`, priority: "0.75", changefreq: "monthly" },
    { loc: `${base}/contact`, priority: "0.85", changefreq: "monthly" },
    { loc: `${base}/insights`, priority: "0.7", changefreq: "weekly" },
    { loc: `${base}/privacy`, priority: "0.2", changefreq: "yearly" },
    { loc: `${base}/terms`, priority: "0.2", changefreq: "yearly" },
    ...experiencesServices.map((s) => ({
      loc: `${base}/services/${s.slug}`,
      priority: "0.9",
      changefreq: "weekly",
    })),
    ...experiencesAudiences.map((a) => ({
      loc: `${base}/for/${a.slug}`,
      priority: "0.8",
      changefreq: "monthly",
    })),
    ...portfolio.map((p) => ({
      loc: `${base}/portfolio/${p.slug}`,
      priority: "0.8",
      changefreq: "monthly",
    })),
  ];

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls.map(
      (u) =>
        `  <url><loc>${u.loc}</loc><lastmod>${lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
    ),
    `</urlset>`,
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
