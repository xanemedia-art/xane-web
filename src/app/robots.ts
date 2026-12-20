import type { MetadataRoute } from "next";
import { indexable } from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * Robots rules for crawlers & AI search bots.
 * Blocks indexing until NEXT_PUBLIC_INDEXABLE="true" is set at launch.
 */
export default function robots(): MetadataRoute.Robots {
  if (!indexable) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/thank-you"] },
      { userAgent: "GPTBot", allow: "/", disallow: ["/admin"] },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: ["/admin"] },
      { userAgent: "PerplexityBot", allow: "/", disallow: ["/admin"] },
      { userAgent: "ClaudeBot", allow: "/", disallow: ["/admin"] },
      { userAgent: "Google-Extended", allow: "/", disallow: ["/admin"] },
    ],
    sitemap: [
      `${site.url}/sitemap.xml`,
      `${site.url}/experiences-sitemap.xml`,
    ],
    host: site.url,
  };
}
