import type { MetadataRoute } from "next";
import { indexable } from "@/lib/seo";

/** Blocks all crawlers until launch. Phase 8 adds per-site sitemaps here. */
export default function robots(): MetadataRoute.Robots {
  return indexable
    ? { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin"] }] }
    : { rules: [{ userAgent: "*", disallow: "/" }] };
}
