/** Shapes for every page's words. Copy lives in data files; pages only lay it out. */

export type Item = { title: string; body: string };
export type QA = { q: string; a: string };

export type ServiceCopy = {
  /** Under 60 characters, for the <title>. */
  metaTitle: string;
  /** 120 to 160 characters, for search results. */
  metaDescription: string;
  h1: string;
  /** 15 to 30 words: how it works and the main benefit. */
  sub: string;
  /** The owner's problem, in their words. */
  problem: { heading: string; body: string };
  /** What is delivered. 3 or 4 items. */
  includes: { heading: string; items: Item[] };
  /** How the work runs. 4 steps. */
  steps: { heading: string; items: Item[] };
  /** Real tools and platforms, by name. */
  tools?: string[];
  faqs: QA[];
  related: string[];
};

export type SimplePage = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  sub: string;
  sections?: { heading: string; body?: string; items?: Item[] }[];
};
