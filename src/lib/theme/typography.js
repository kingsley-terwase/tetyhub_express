import { fontStack, fonts, colors, primaryScale, accentScale } from "@/config/brand";

export const THEME_KEY = "theme";

/* ─────────────────────────────── typography ─────────────────────────────── */

export const fontSizes = {
  h1: "30px",
  h2: "22px",
  h3: "17px",
  caption: "12px",
  body1: "14px",
  body2: "14px",
};

export const BODY = fontStack(fonts.body);

export const DISPLAY = fontStack(fonts.display);

export const MONO = fontStack(fonts.mono);

/**
 * Legacy keys (primary/secondary/tertiary/unique) are kept so older pages keep
 * compiling; they all resolve to the two brand fonts.
 */
export const typefaces = {
  default: BODY,
  body: BODY,
  display: DISPLAY,
  mono: MONO,
  primary: BODY,
  secondary: BODY,
  tertiary: DISPLAY,
  unique: DISPLAY,
};

/* ───────────────────────────── static palette ───────────────────────────── */

/** Mode-independent brand colours for places that have no access to useColor(). */
export const palette = {
  primary: colors.primary,
  primaryLight: primaryScale[400],
  primaryDark: primaryScale[800],
  accent: colors.accent,
  success: colors.success,
  warning: colors.warning,
  danger: colors.danger,
  info: colors.info,
  violet: colors.violet,
  hot: colors.hot,
  white: "#FFFFFF",
  black: "#000000",
};

export { primaryScale, accentScale };
