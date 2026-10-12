
/**
 * ════════════════════════════════════════════════════════════════════════════
 *  TetyHub — BRAND & DESIGN TOKENS  (the ONE place to restyle the whole app)
 * ════════════════════════════════════════════════════════════════════════════
 *
 *  Change a value here and it flows everywhere:
 *    • every MUI component (buttons, inputs, chips, tables…)  via src/themes
 *    • every page that reads useColor() / typefaces / radiusTokens
 *    • the CSS custom properties (--th-*) used by index.css
 *    • the Google Fonts that get downloaded (src/config/applyBrand.js)
 *
 *  Quick recipes
 *    New brand colour ........ edit `colors.primary` (a full 50–900 scale is derived)
 *    New accent colour ....... edit `colors.accent`
 *    New fonts ............... edit `fonts.display` / `fonts.body` (just the Google Font name)
 *    Rounder / sharper UI .... edit `shape.radius`
 *    Business name ........... edit `identity`
 *
 *  Business RULES (commission %, price cap, payout timing…) live in platform.js.
 */

/* ───────────────────────────── colour helpers ───────────────────────────── */

export const clamp = (n, lo = 0, hi = 255) => Math.min(hi, Math.max(lo, n));

/** "#abc" | "#aabbcc" -> [r,g,b] */
export function hexToRgb(hex) {
  let h = String(hex).replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h.slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex([r, g, b]) {
  return (
    "#" +
    [r, g, b]
      .map((v) => clamp(Math.round(v)).toString(16).padStart(2, "0"))
      .join("")
  );
}

/** Blend `hex` toward `target` by `amount` (0 = hex, 1 = target). */
export function mix(hex, target, amount) {
  const a = hexToRgb(hex);
  const b = hexToRgb(target);
  return rgbToHex(a.map((v, i) => v + (b[i] - v) * amount));
}

export const tint = (hex, amount) => mix(hex, "#ffffff", amount);

export const shade = (hex, amount) => mix(hex, "#000000", amount);

/** 8-digit hex with alpha, e.g. alpha("#2C3891", 0.12) -> "#2c38911f" */
export function alpha(hex, a) {
  const base = rgbToHex(hexToRgb(hex));
  return base + Math.round(clamp(a, 0, 1) * 255).toString(16).padStart(2, "0");
}

/** Builds a Tailwind-style 50…900 scale around a single brand colour (= 600). */
export function scale(hex) {
  return {
    50: tint(hex, 0.93),
    100: tint(hex, 0.85),
    200: tint(hex, 0.7),
    300: tint(hex, 0.5),
    400: tint(hex, 0.28),
    500: tint(hex, 0.12),
    600: hex,
    700: shade(hex, 0.16),
    800: shade(hex, 0.32),
    900: shade(hex, 0.5),
  };
}
