import { rules, splitBooking } from "@/config/platform";

export const DAY = 86400000;

export const now = () => Date.now();

export const daysFromNow = (n) => new Date(now() + n * DAY).toISOString();

export const hoursFromNow = (n) => new Date(now() + n * 3600000).toISOString();

export const fmtDay = (d) => d.toLocaleDateString("en-NG", { day: "numeric", month: "short" });

/** Deterministic 30-day earnings curve (no Math.random → stable screenshots/tests). */
export function buildEarnings(days = 30) {
  const out = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now() - i * DAY);
    const wave = Math.sin((days - i) / 2.6) * 0.5 + 0.5;
    const weekend = [5, 6].includes(d.getDay()) ? 1.35 : 1;
    const gross = Math.round((9000 + wave * 26000) * weekend + ((days - i) % 4) * 3500);
    const net = Math.round(gross * (1 - rules.serviceCommission.default / 100));
    out.push({ date: d.toISOString(), label: fmtDay(d), gross, net });
  }
  return out;
}

export const earnings = buildEarnings(30);

export const sum = (arr, k) => arr.reduce((a, b) => a + b[k], 0);

export const bookings = [
  { id: "bk_2481", ref: "TH-2481", service: "Deep Home Cleaning (up to 3 rooms)", packageName: "Basic", customer: "Amaka O.", area: "Lekki, Lagos", scheduledAt: hoursFromNow(26), price: 12000, status: "requested", respondWithinHours: 9, note: "3-bedroom flat, 2nd floor. Gate code will be shared after confirmation." },
  { id: "bk_2480", ref: "TH-2480", service: "Small Office Cleaning", packageName: "Basic", customer: "Brightline Ltd", area: "Ikeja, Lagos", scheduledAt: hoursFromNow(52), price: 25000, status: "requested", respondWithinHours: 4, note: "Ground floor office, ~120 m². After working hours please." },
  { id: "bk_2476", ref: "TH-2476", service: "Deep Home Cleaning (up to 3 rooms)", packageName: "Standard", customer: "Tunde A.", area: "GRA, Port Harcourt", scheduledAt: hoursFromNow(5), price: 21600, status: "confirmed", note: "Paid — funds held in escrow." },
  { id: "bk_2471", ref: "TH-2471", service: "Deep Home Cleaning (up to 3 rooms)", packageName: "Basic", customer: "Ngozi E.", area: "Bodija, Ibadan", scheduledAt: hoursFromNow(-2), price: 12000, status: "in_progress", note: "Started 2h ago. Upload proof when finished." },
  { id: "bk_2466", ref: "TH-2466", service: "Small Office Cleaning", packageName: "Basic", customer: "Kora Studios", area: "Independence Layout, Enugu", scheduledAt: hoursFromNow(-20), price: 25000, status: "awaiting_release", releaseInHours: 52, note: "Marked complete. Auto-release unless the buyer raises an issue." },
  { id: "bk_2459", ref: "TH-2459", service: "Deep Home Cleaning (up to 3 rooms)", packageName: "Basic", customer: "Halima S.", area: "Nasarawa, Kano", scheduledAt: daysFromNow(-4), price: 12000, status: "completed", rating: 5, note: "Payment released." },
  { id: "bk_2452", ref: "TH-2452", service: "Deep Home Cleaning (up to 3 rooms)", packageName: "Premium", customer: "David I.", area: "Lekki, Lagos", scheduledAt: daysFromNow(-6), price: 31200, status: "completed", rating: 5, note: "Payment released." },
  { id: "bk_2440", ref: "TH-2440", service: "Small Office Cleaning", packageName: "Basic", customer: "Peak Foods", area: "Ikeja, Lagos", scheduledAt: daysFromNow(-9), price: 25000, status: "disputed", note: "Buyer says two rooms were missed. Review the evidence." },
  { id: "bk_2431", ref: "TH-2431", service: "Deep Home Cleaning (up to 3 rooms)", packageName: "Basic", customer: "Chidi U.", area: "GRA, Port Harcourt", scheduledAt: daysFromNow(-12), price: 12000, status: "cancelled", note: "Cancelled by buyer more than 24h before — no fee." },
].map((b) => ({ ...b, ...splitBooking(b.price) }));

export const orders = [
  { id: "ord_9112", ref: "ORD-9112", item: "Wireless Earbuds Pro × 1", customer: "Sade K.", total: 42000, status: "to_ship", placedAt: hoursFromNow(-3) },
  { id: "ord_9108", ref: "ORD-9108", item: "Hand-loomed Tote × 2", customer: "Ify N.", total: 37000, status: "shipped", placedAt: hoursFromNow(-30) },
  { id: "ord_9099", ref: "ORD-9099", item: "Running Sneakers × 1", customer: "Musa B.", total: 38500, status: "delivered", placedAt: daysFromNow(-4) },
];
