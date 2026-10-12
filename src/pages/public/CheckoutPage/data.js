// @ts-nocheck
import { keyframes } from "@emotion/react";

export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const pop = keyframes`
  0% { transform: scale(0.9); opacity: 0.4; }
  100% { transform: scale(1); opacity: 1; }
`;

// Client-side only until a real coupon endpoint exists (confirmed: none yet).
// The server's own `discount`/`coupon` fields always win if it ever returns
// a non-zero discount — this just layers on top for now.
export const PROMO_CODES = {
  WELCOME10: 0.1,
};

// UI payment options, each mapped to the actual gateway string the checkout
// API expects. Every option routes to "paystack" today since that's the
// only gateway confirmed wired server-side.
export const PAYMENT_METHODS = [
  { key: "card", label: "Debit / Credit Card", hint: "Visa, Mastercard, Verve", gateway: "paystack" },
  { key: "transfer", label: "Bank Transfer", hint: "Instant, via your bank app", gateway: "paystack" },
  { key: "ussd", label: "USSD", hint: "Dial code from any phone", gateway: "paystack" },
  // "Pay on completion" removed (plan B6): every booking is paid on-platform so escrow,
  // refunds and dispute help always apply.
];

export const CURRENCY = "₦";
