// @ts-nocheck
import { keyframes } from "@emotion/react";

export const ringPop = keyframes`
  0% { transform: scale(0.6); opacity: 0; }
  60% { transform: scale(1.08); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
`;

export const checkDraw = keyframes`
  from { stroke-dashoffset: 40; }
  to { stroke-dashoffset: 0; }
`;

export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const TIMELINE = [
  {
    key: "placed",
    label: "Order placed",
    detail: "We've received your booking and payment.",
  },
  {
    key: "confirmed",
    label: "Provider confirms",
    detail: "They'll reach out within a couple of hours to confirm details.",
  },
  {
    key: "day",
    label: "Service day",
    detail: "Your provider arrives at the scheduled date and time.",
  },
  {
    key: "done",
    label: "Mark as complete",
    detail:
      "Confirm the job's done so payment is released and you can leave a review.",
  },
];
