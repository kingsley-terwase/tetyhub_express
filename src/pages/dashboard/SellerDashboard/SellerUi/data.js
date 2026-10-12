// @ts-nocheck
import { palette } from "@/lib/theme";
import { surfaces } from "@/config/brand";

export const AVATAR_PALETTE = [
  palette.primary,
  palette.violet,
  palette.success,
  palette.warning,
  palette.info,
  palette.danger,
];

// tone -> color mapping used by Pill. Keep this the single source of truth
// so "success" always means the same green everywhere in the dashboard.
export const TONES = {
  neutral: surfaces.light.textTertiary,
  info: palette.info,
  success: palette.success,
  warning: palette.warning,
  danger: palette.danger,
  brand: palette.primary,
};
