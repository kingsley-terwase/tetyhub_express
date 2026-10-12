import { primaryScale, colors, accentScale, surfaces, shade, alpha, shape } from "@/config/brand";

/** Ready-made gradients so hero bands / cards all share the brand look. */
export const gradients = {
  brand: `linear-gradient(135deg, ${primaryScale[800]} 0%, ${colors.primary} 55%, ${primaryScale[500]} 100%)`,
  brandSoft: `linear-gradient(160deg, ${primaryScale[50]} 0%, #FFFFFF 70%)`,
  accent: `linear-gradient(135deg, ${accentScale[400]} 0%, ${colors.accent} 60%, ${accentScale[700]} 100%)`,
  sidebar: `linear-gradient(180deg, ${surfaces.light.sidebar} 0%, ${shade(surfaces.light.sidebar, 0.35)} 100%)`,
  mesh: `radial-gradient(60% 60% at 15% 10%, ${alpha(colors.primary, 0.14)} 0%, transparent 60%), radial-gradient(50% 50% at 90% 20%, ${alpha(colors.accent, 0.18)} 0%, transparent 60%)`,
};

/* ───────────────────────── spacing / radius / sizing ────────────────────── */

export const spacing = {
  0: "0px",
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  7: "28px",
  8: "32px",
  9: "36px",
  10: "40px",
};

export const spacingTokens = {
  xs: spacing[1],
  sm: spacing[2],
  md: spacing[4],
  lg: spacing[6],
  xl: spacing[8],
};

/** Original px values × (shape.radius / 12) so one number rescales every corner. */
export const K = shape.radius / 12;

export const r = (px) => `${Math.round(px * K)}px`;

export const radius = {
  0: "0px",
  1: r(2),
  2: r(4),
  3: r(6),
  4: r(8),
  5: r(10),
  6: r(12),
  7: r(14),
  8: r(16),
  9: r(18),
  10: r(20),
  11: r(22),
  12: r(24),
  full: "9999px",
};

export const radiusTokens = {
  sm: radius[2],
  md: radius[4],
  lg: radius[6],
  xl: radius[8],
  "2xl": radius[9],
  "3xl": radius[10],
  "4xl": radius[11],
  "5xl": radius[12],
};

export const layout = {
  container: shape.container,
  sidebarWidth: 268,
  navHeight: 64,
};

export const inputHeight = "30px";

export const dashboardNavHeight = `${layout.navHeight}px`;

export const actionSizes = {
  small: "26px",
};

export const inputPadding = {
  x: spacing[3],
  y: 0,
};
