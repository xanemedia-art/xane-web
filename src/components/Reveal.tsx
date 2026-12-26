import type { ReactNode } from "react";

/**
 * Taste motion principle: content renders fully visible at rest with zero
 * scroll-hide opacity traps. Only the hero plays a single load entrance.
 */
export default function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
