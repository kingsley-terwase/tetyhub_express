import { colors, surfaces, primaryScale, tint } from "@/config/brand";

/* ───────────────────────────── main (brand) colours ─────────────────────── */

export const mainColors = {
  light: {
    primary: colors.primary,
    secondary: surfaces.light.textSecondary,
    tertiary: colors.accent,
    accent: colors.accent,
    success: colors.success,
    warning: colors.warning,
    error: colors.danger,
    info: colors.info,
  },
  dark: {
    primary: primaryScale[400],
    secondary: surfaces.dark.textSecondary,
    tertiary: colors.accent,
    accent: colors.accent,
    success: tint(colors.success, 0.2),
    warning: tint(colors.warning, 0.2),
    error: tint(colors.danger, 0.2),
    info: tint(colors.info, 0.2),
  },
};

/* ─────────────────────────────── surfaces ───────────────────────────────── */

export const backgroundColors = {
  light: {
    primary: surfaces.light.page,
    secondary: surfaces.light.subtle,
    tertiary: surfaces.light.card,
    quaternary: surfaces.light.card,
    dashboard: surfaces.light.dashboard,
    sidebar: surfaces.light.sidebar,
    raised: surfaces.light.raised,
  },
  dark: {
    primary: surfaces.dark.page,
    secondary: surfaces.dark.subtle,
    tertiary: surfaces.dark.card,
    quaternary: surfaces.dark.card,
    dashboard: surfaces.dark.dashboard,
    sidebar: surfaces.dark.sidebar,
    raised: surfaces.dark.raised,
  },
};

export const borderColors = {
  light: {
    primary: surfaces.light.border,
    secondary: surfaces.light.borderSoft,
    tertiary: surfaces.light.borderFaint,
    faint: "rgba(14, 18, 41, 0.05)",
  },
  dark: {
    primary: surfaces.dark.border,
    secondary: surfaces.dark.borderSoft,
    tertiary: surfaces.dark.borderFaint,
    faint: "rgba(255, 255, 255, 0.05)",
  },
};

export const foregroundColors = {
  light: {
    primary: surfaces.light.text,
    secondary: surfaces.light.textSecondary,
    tertiary: surfaces.light.textTertiary,
    disabled: surfaces.light.textDisabled,
    "main-primary": mainColors.light.primary,
  },
  dark: {
    primary: surfaces.dark.text,
    secondary: surfaces.dark.textSecondary,
    tertiary: surfaces.dark.textTertiary,
    disabled: surfaces.dark.textDisabled,
    "main-primary": mainColors.dark.primary,
  },
};
