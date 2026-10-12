// @ts-nocheck
import { keyframes } from "@emotion/react";

export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const pop = keyframes`
  0% { transform: scale(0.9); opacity: 0.4; }
  100% { transform: scale(1); opacity: 1; }
`;

// Client-side only. The API returns `coupon: null`, so a coupon endpoint may
// exist on the backend; if it does, replace this with a real call.
export const PROMO_CODES = {
  WELCOME10: 0.1,
  TETY5: 0.05,
};

// Change this if the backend returns prices in another currency (e.g. "$").
export const CURRENCY = "₦";
