/**
 * Support-chat content. This is a scripted assistant until a live-support
 * backend exists — replace `answerFor` with an API call when it does.
 */
import { identity } from "@/config/brand";
import { rules } from "@/config/platform";

export const GREETING = [
  "Hi there! I'm TetyBot, your TetyHub helper.",
  "Ask me about orders, bookings, payments or selling — or tap a quick option below.",
];

export const QUICK_REPLIES = [
  "Track my order",
  "Booking help",
  "Payments & refunds",
  "Sell on TetyHub",
  "Talk to a human",
];

const INTENTS = [
  {
    match: ["track", "order", "delivery", "shipping"],
    reply: "You can follow any order from Account → Orders, or use Track Order in the menu with your order number. Delivery updates appear there in real time.",
  },
  {
    match: ["book", "service", "provider", "appointment"],
    reply: `Pick a service, choose a package and send a booking request. The provider replies within ${rules.bookingResponseHours} hours, and your money stays protected until the job is done.`,
  },
  {
    match: ["pay", "refund", "money", "escrow", "cancel"],
    reply: `Payments are held safely by TetyHub and released after you confirm — or automatically after ${rules.escrowAutoReleaseHours.default} hours. You can cancel free up to ${rules.cancellation.freeUntilHoursBefore} hours before a booking.`,
  },
  {
    match: ["sell", "vendor", "seller", "provider", "earn", "commission"],
    reply: `Selling is free to start — we only take ${rules.serviceCommission.min}–${rules.serviceCommission.max}% when you complete a job. Tap "Sell" in the header to apply.`,
  },
  {
    match: ["human", "agent", "person", "whatsapp", "call"],
    reply: `Of course! Reach our team on WhatsApp or at ${identity.supportEmail} (${identity.supportHours}).`,
    whatsapp: true,
  },
];

const FALLBACK =
  "Thanks for your message! A teammate will follow up shortly. For faster help you can message us on WhatsApp.";

/** @param {string} text */
export function answerFor(text) {
  const t = text.toLowerCase();
  const hit = INTENTS.find((i) => i.match.some((m) => t.includes(m)));
  return hit ?? { reply: FALLBACK, whatsapp: true };
}
