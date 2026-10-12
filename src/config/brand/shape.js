import { scale } from "./colorMath";
import { colors } from "./palette";

/* ──────────────────────────────────── shape ──────────────────────────────── */

export const shape = {
  /** Base corner radius in px. 12 = friendly modern; 6 = crisp; 20 = very soft. */
  radius: 12,
  /** Max width of public pages. */
  container: 1240,
};

/* ───────────────────────────── derived (do not edit) ─────────────────────── */

export const primaryScale = scale(colors.primary);

export const accentScale = scale(colors.accent);
