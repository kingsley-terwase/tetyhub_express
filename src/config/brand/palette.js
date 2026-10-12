/* ────────────────────────────────── colours ──────────────────────────────── */

export const colors = {
  /** Brand blue — sampled from the TetyHub logo. */
  primary: "#0F4CA7",
  /** Brand orange — sampled from the TetyHub logo. Used for CTAs and highlights. */
  accent: "#F7941D",
  success: "#16A34A",
  warning: "#D97706",
  danger: "#DC2626",
  info: "#0891B2",
  /** Extra data-viz hue (charts, avatars). */
  violet: "#7C3AED",
  /** Hot-deal red used for flash sales and discount badges. */
  hot: "#E11D48",
};

/**
 * Neutral surfaces & text. Slightly indigo-tinted so greys feel on-brand.
 * Keep contrast: text.primary on surfaces must stay ≥ 7:1, text.secondary ≥ 4.5:1.
 */
export const surfaces = {
  light: {
    page: "#FFFFFF",
    subtle: "#F4F7FC",
    card: "#FFFFFF",
    raised: "#FFFFFF",
    dashboard: "#EEF3FA",
    sidebar: "#0A2D63",
    border: "#DFE7F3",
    borderSoft: "#E9EFF8",
    borderFaint: "#F1F5FB",
    text: "#0B1B33",
    textSecondary: "#4F5F78",
    textTertiary: "#7F8EA5",
    textDisabled: "#C1CCDC",
    input: "#F4F7FC",
  },
  dark: {
    page: "#08101F",
    subtle: "#0C1628",
    card: "#101D33",
    raised: "#16253F",
    dashboard: "#060C18",
    sidebar: "#071327",
    border: "#243552",
    borderSoft: "#1B2A44",
    borderFaint: "#15223A",
    text: "#EEF3FB",
    textSecondary: "#9DB0CC",
    textTertiary: "#6C82A3",
    textDisabled: "#41567A",
    input: "#13203A",
  },
};
