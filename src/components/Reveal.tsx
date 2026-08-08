import type { ReactNode } from "react";

/**
 * Wipe-up reveal for display headings.
 *
 * The clip lives on this inner span rather than on the element carrying
 * `data-reveal-mask`. That matters: IntersectionObserver computes intersection
 * against the target's *clipped* box, so clipping the observed element to zero
 * height means it never reports as intersecting and would stay hidden forever.
 * The observed element keeps its full box; only its contents are masked.
 */
export function MaskLine({ children }: { children: ReactNode }) {
  return <span className="maskline">{children}</span>;
}
