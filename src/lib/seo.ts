import type { Metadata } from "next";

/**
 * Search engines may index the sites only once NEXT_PUBLIC_INDEXABLE is "true"
 * (set at launch, on the real domains). Until then every page says noindex,
 * so the vercel.app preview addresses never show up in Google.
 */
export const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export const robotsMeta: Metadata["robots"] = indexable
  ? { index: true, follow: true }
  : { index: false, follow: false, googleBot: { index: false, follow: false } };
