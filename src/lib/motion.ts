/**
 * Animations play for every visitor, even if their device has "reduce motion" turned on.
 * Set this to false to respect that setting again (the shape stays still, the colour
 * switch is instant and section fade-ins are skipped for those visitors).
 */
export const ALWAYS_ANIMATE = true;

export function shouldReduceMotion(): boolean {
  if (ALWAYS_ANIMATE) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
