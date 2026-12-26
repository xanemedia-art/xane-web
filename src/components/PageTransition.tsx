import type { ReactNode } from "react";

/**
 * Soft entrance on every route change (used from each site's template.tsx, which
 * re-mounts per navigation). Pure CSS: the page never waits for JavaScript, and
 * with reduced motion it is simply there. See `.page-in` in globals.css.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
