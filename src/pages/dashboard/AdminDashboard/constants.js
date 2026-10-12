// @ts-nocheck
import { keyframes } from "@emotion/react";
import { palette } from "@/lib/theme";

export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Semantic status colors — deliberately outside the brand token system
// because a dashboard needs states (pending/success/danger) to read the
// same regardless of which theme skin is active.
export const STATUS = {
  pending: { bg: "rgba(240,177,0,0.12)", fg: palette.warning, label: "Pending" },
  approved: { bg: "rgba(34,197,94,0.12)", fg: palette.success, label: "Approved" },
  rejected: { bg: "rgba(248,81,73,0.12)", fg: palette.danger, label: "Rejected" },
  flagged: { bg: "rgba(248,81,73,0.12)", fg: palette.danger, label: "Flagged" },
  live: { bg: "rgba(34,197,94,0.12)", fg: palette.success, label: "Live" },
  in_review: { bg: "rgba(88,166,255,0.12)", fg: palette.info, label: "In review" },
  confirmed: { bg: "rgba(88,166,255,0.12)", fg: palette.info, label: "Confirmed" },
  in_progress: {
    bg: "rgba(240,177,0,0.12)",
    fg: palette.warning,
    label: "In progress",
  },
  completed: { bg: "rgba(34,197,94,0.12)", fg: palette.success, label: "Completed" },
  cancelled: {
    bg: "rgba(139,148,158,0.14)",
    fg: "#8B949E",
    label: "Cancelled",
  },
  disputed: { bg: "rgba(248,81,73,0.12)", fg: palette.danger, label: "Disputed" },
};
