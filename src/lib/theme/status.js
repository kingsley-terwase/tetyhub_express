import { tint, alpha, primaryScale, colors, surfaces } from "@/config/brand";

/* ───────────────────────────── status colours ───────────────────────────── */

export function statusSet(mode) {
  const dark = mode === "dark";
  const pick = (c) => (dark ? tint(c, 0.2) : c);
  const bg = (c) => (dark ? alpha(c, 0.18) : tint(c, 0.9));
  const make = (c) => ({ primary: pick(c), secondary: bg(c) });
  const brand = dark ? primaryScale[400] : colors.primary;
  return {
    primary: { primary: brand, secondary: dark ? alpha(brand, 0.18) : tint(colors.primary, 0.92) },
    success: make(colors.success),
    error: make(colors.danger),
    warning: make(colors.warning),
    info: make(colors.info),
    secondary: { primary: brand, secondary: dark ? alpha(brand, 0.18) : tint(colors.primary, 0.92) },
    neutral: {
      primary: dark ? surfaces.dark.textSecondary : surfaces.light.textSecondary,
      secondary: dark ? alpha("#FFFFFF", 0.08) : surfaces.light.subtle,
    },
    purple: make(colors.violet),
    accent: make(colors.accent),
  };
}

export const statusColors = {
  light: statusSet("light"),
  dark: statusSet("dark"),
};

/* ─────────────────────────────── buttons ────────────────────────────────── */

export const triple = (normal, hover = normal, focus = hover) => ({ normal, hover, focus });

/** Builds the 4 button looks (default / outline / bare / ghost) for one colour. */
export function buttonFamily(base, { hover, focus, on = "#FFFFFF" }) {
  return {
    default: {
      bg: triple(base, hover, focus),
      border: triple(base, hover, focus),
      fg: triple(on),
    },
    outline: {
      bg: triple("transparent", alpha(base, 0.08), alpha(base, 0.14)),
      border: triple(base, hover, focus),
      fg: triple(base, hover, focus),
    },
    bare: {
      bg: triple("transparent", alpha(base, 0.08), alpha(base, 0.14)),
      border: triple("transparent"),
      fg: triple(base, hover, focus),
    },
    ghost: {
      bg: triple(alpha(base, 0.12), alpha(base, 0.18), alpha(base, 0.24)),
      border: triple(alpha(base, 0.12), alpha(base, 0.18), alpha(base, 0.24)),
      fg: triple(base),
    },
  };
}
