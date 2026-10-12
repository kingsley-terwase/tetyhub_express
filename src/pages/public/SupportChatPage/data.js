// @ts-nocheck
import { keyframes } from "@emotion/react";

export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const bounce = keyframes`
  0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
  30% { transform: translateY(-4px); opacity: 1; }
`;

export const QUICK_REPLIES = [
  "Where's my provider?",
  "I want a refund",
  "Help me reschedule",
  "Report an issue",
];

export const CANNED_RESPONSES = {
  "where's my provider?":
    "Your provider is confirmed for the scheduled time. You can message or call them directly from the order tracking page — want me to pull that up?",
  "i want a refund":
    "I can help with that. Refunds are automatic if you cancel more than 48 hours before your booking. If the job already happened, I'll need a few details first — can you tell me what went wrong?",
  "help me reschedule":
    "No problem — you can reschedule directly from your order's tracking page under 'Booking details'. Want me to walk you through it?",
  "report an issue":
    "Sorry to hear that. You can file a detailed report from the order page, or tell me here what happened and I'll open a ticket for you.",
};

export const defaultReply =
  "Thanks for the details — I've noted this down. A member of the team will follow up shortly, usually within a couple of hours.";
