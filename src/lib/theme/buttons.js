import { surfaces, tint, shade, primaryScale, colors } from "@/config/brand";
import { triple, buttonFamily } from "./status";
import { palette } from "./typography";

/** Neutral "secondary" buttons (greys that follow the surface palette). */
export function neutralFamily(mode) {
  const s = surfaces[mode];
  const dark = mode === "dark";
  const hover = dark ? tint(s.raised, 0.06) : shade(s.subtle, 0.04);
  const focus = dark ? tint(s.raised, 0.1) : shade(s.subtle, 0.08);
  return {
    default: {
      bg: triple(dark ? s.raised : s.subtle, hover, focus),
      border: triple(s.border, s.border, s.border),
      fg: triple(s.text),
    },
    outline: {
      bg: triple(s.card, hover, focus),
      border: triple(s.border, s.textTertiary, s.textSecondary),
      fg: triple(s.textSecondary, s.text, s.text),
    },
    bare: {
      bg: triple("transparent", hover, focus),
      border: triple("transparent"),
      fg: triple(s.textSecondary, s.text, s.text),
    },
    ghost: {
      bg: triple(dark ? s.raised : s.subtle),
      border: triple(dark ? s.raised : s.subtle),
      fg: triple(s.textTertiary),
    },
  };
}

export function buttonSet(mode) {
  const dark = mode === "dark";
  const primary = dark ? primaryScale[500] : colors.primary;
  return {
    primary: buttonFamily(primary, {
      hover: dark ? primaryScale[400] : primaryScale[700],
      focus: dark ? primaryScale[300] : primaryScale[800],
    }),
    secondary: neutralFamily(mode),
    destructive: buttonFamily(colors.danger, {
      hover: shade(colors.danger, 0.12),
      focus: shade(colors.danger, 0.24),
    }),
    success: buttonFamily(colors.success, {
      hover: shade(colors.success, 0.12),
      focus: shade(colors.success, 0.24),
    }),
    accent: buttonFamily(colors.accent, {
      hover: shade(colors.accent, 0.08),
      focus: shade(colors.accent, 0.16),
      on: surfaces.light.text,
    }),
  };
}

export const buttonColors = {
  light: buttonSet("light"),
  dark: buttonSet("dark"),
};
