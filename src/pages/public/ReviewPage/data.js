// @ts-nocheck
import { keyframes } from "@emotion/react";
import { palette } from "@/lib/theme";

export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Bouncy entrance for the success checkmark — overshoots then settles.
export const bounceIn = keyframes`
  0% { transform: scale(0); opacity: 0; }
  45% { transform: scale(1.18); opacity: 1; }
  65% { transform: scale(0.92); }
  82% { transform: scale(1.06); }
  100% { transform: scale(1); }
`;

// Expanding ring that fires once and fades — the "ripple" behind the checkmark.
export const rippleOut = keyframes`
  0% { transform: scale(0.75); opacity: 0.55; }
  100% { transform: scale(2.6); opacity: 0; }
`;

// One-shot confetti particle: flies outward to its own (--tx, --ty), spins, fades.
export const confettiFly = keyframes`
  0% { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
  100% { transform: translate(var(--tx), var(--ty)) rotate(var(--rot)) scale(0.4); opacity: 0; }
`;

export const RATING_LABELS = [
  "",
  "Not great",
  "Could be better",
  "It was okay",
  "Really good",
  "Excellent!",
];

export const TAGS_BY_RATING = {
  low: [
    "Late arrival",
    "Poor communication",
    "Not as described",
    "Would not rebook",
  ],
  high: [
    "On time",
    "Great communication",
    "High quality work",
    "Friendly",
    "Would book again",
    "Good value",
  ],
};

export const CONFETTI_COLORS = [
  palette.warning,
  "#2ecc71",
  "#3498db",
  "#e74c3c",
  "#9b59b6",
  "#1abc9c",
];
