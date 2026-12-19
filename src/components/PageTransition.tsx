"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Soft entrance on every route change (used from each site's template.tsx,
 * which re-mounts per navigation). Opacity only, so nothing shifts layout
 * and the first paint is never hidden for long.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}
