// @ts-nocheck
/**
 * One place that decides which colour a status gets, so an order, a return and a
 * ticket in the same state look the same everywhere. Tones match <Pill tone=…>.
 */
const MAP = [
  ["success", /^(paid|completed?|delivered|active|verified|approved|resolved|accepted|success|refunded|released|settled|done|read)$/],
  ["danger", /^(critical|urgent|failed|cancel+ed|declined|rejected|expired|suspended|revoked|disputed|error|denied|past_due)$/],
  ["warning", /^(warn|warning|waiting_on_user|waiting_on_customer|high|pending|unpaid|awaiting_shipment|awaiting_payment|processing|in_review|invited|trialing|requested|open|not_requested|in_progress)$/],
  ["info", /^(medium|shipped|in_transit|out_for_delivery|confirmed|assigned|under_review|info|scheduled)$/],
];

/** @param {string} status @returns {"success"|"danger"|"warning"|"info"|"neutral"} */
export function toneFor(status) {
  const s = String(status ?? "").toLowerCase().replace(/[\s-]+/g, "_");
  return MAP.find(([, re]) => re.test(s))?.[0] ?? "neutral";
}

/** "awaiting_shipment" → "Awaiting shipment" */
export function statusLabel(status) {
  const s = String(status ?? "").replace(/[_-]+/g, " ").trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "—";
}
