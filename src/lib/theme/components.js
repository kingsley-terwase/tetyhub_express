import { surfaces, mix, tint, colors, alpha, primaryScale } from "@/config/brand";
import { statusColors } from "./status";

/* ───────────────────────────────── inputs ───────────────────────────────── */

export function inputSet(mode) {
  const s = surfaces[mode];
  const status = statusColors[mode];
  const dark = mode === "dark";
  const err = status.error.primary;
  const variant = (bg, border) => ({
    default: { fg: s.text, placeholder: s.textTertiary, bg, border },
    error: { fg: err, placeholder: err, bg: err + "0D", border: err },
    disabled: {
      fg: s.textDisabled,
      placeholder: s.textDisabled,
      bg,
      border: s.borderSoft,
    },
  });
  return {
    outlined: variant(s.input, s.border),
    filled: variant(dark ? s.raised : s.card, dark ? s.raised : s.card),
  };
}

export const inputColors = {
  light: inputSet("light"),
  dark: inputSet("dark"),
};

/* ─────────────────────────── menus / elevation / misc ───────────────────── */

export const scrollBarColors = {
  light: { track: "transparent", thumb: mix(surfaces.light.textTertiary, "#FFFFFF", 0.35) },
  dark: { track: "transparent", thumb: mix(surfaces.dark.textTertiary, "#000000", 0.2) },
};

export const menuColors = {
  light: {
    bg: surfaces.light.raised,
    fg: surfaces.light.textSecondary,
    border: surfaces.light.border,
  },
  dark: {
    bg: surfaces.dark.raised,
    fg: surfaces.dark.textSecondary,
    border: surfaces.dark.border,
  },
};

export const menuItemColors = {
  light: {
    default: { bg: surfaces.light.raised, fg: surfaces.light.text },
    hover: { bg: tint(colors.primary, 0.92), fg: colors.primary },
  },
  dark: {
    default: { bg: surfaces.dark.raised, fg: surfaces.dark.text },
    hover: { bg: alpha(primaryScale[400], 0.16), fg: primaryScale[300] },
  },
};

export const elevateColors = {
  light: { primary: surfaces.light.subtle },
  dark: { primary: surfaces.dark.raised },
};

export const shadowColors = {
  light: {
    default: "0 1px 2px rgba(16, 24, 60, 0.06), 0 1px 3px rgba(16, 24, 60, 0.10)",
    soft: "0 1px 2px rgba(16, 24, 60, 0.04)",
    spread: "0 4px 16px rgba(16, 24, 60, 0.08)",
    spreadSoft: "0 2px 8px rgba(16, 24, 60, 0.05)",
    lg: "0 18px 40px -12px rgba(16, 24, 60, 0.18)",
    xl: "0 30px 60px -18px rgba(16, 24, 60, 0.28)",
    glow: `0 10px 30px -8px ${alpha(colors.primary, 0.45)}`,
  },
  dark: {
    default: "0 1px 2px rgba(0, 0, 0, 0.4)",
    soft: "0 1px 2px rgba(0, 0, 0, 0.3)",
    spread: "0 4px 16px rgba(0, 0, 0, 0.35)",
    spreadSoft: "0 2px 8px rgba(0, 0, 0, 0.3)",
    lg: "0 18px 40px -12px rgba(0, 0, 0, 0.6)",
    xl: "0 30px 60px -18px rgba(0, 0, 0, 0.7)",
    glow: `0 10px 30px -8px ${alpha(primaryScale[500], 0.5)}`,
  },
};
