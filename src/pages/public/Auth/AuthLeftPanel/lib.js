// @ts-nocheck
import { fadeInUp } from "./data";

// Staggered entrance timing for each content block — one orchestrated
// load-in sequence rather than everything animating independently.
export const reveal = (delayMs) => ({
  animation: `${fadeInUp} 0.6s ease-out ${delayMs}ms both`,
  "@media (prefers-reduced-motion: reduce)": { animation: "none" },
});
