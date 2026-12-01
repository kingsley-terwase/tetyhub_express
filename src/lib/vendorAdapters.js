/**
 * Adapters between the vendor API and the dashboard UI. The Postman collection ships
 * requests without saved responses, so every field read is defensive.
 */
import { rules, splitBooking } from "@/config/platform";
import { extractList } from "@/lib/marketplace";

const num = (v) => (v === null || v === undefined || v === "" ? null : Number(v));
const MONEY_KEY = /revenue|sales|earning|amount|balance|payout|total_value|income|commission/i;
const label = (k) => k.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

/** Turns any flat `{ key: number }` payload into KPI cards (money-looking keys are formatted as ₦). */
export function toKpis(obj = {}) {
  return Object.entries(obj)
    .filter(([, v]) => typeof v === "number" || (typeof v === "string" && v.trim() !== "" && !Number.isNaN(Number(v)) && !/id$/i.test(v)))
    .filter(([k]) => !/(^id$|_id$|page|limit|offset)/i.test(k))
    .slice(0, 8)
    .map(([key, v]) => ({ key, label: label(key), value: Number(v), money: MONEY_KEY.test(key) }));
}

export function toSeries(list = []) {
  return extractList(list).map((p, i) => {
    const amount = num(p.revenue ?? p.total ?? p.amount ?? p.sales ?? p.value) ?? 0;
    const d = p.date ?? p.day ?? p.period ?? p.label ?? p.month;
    const text = d && !Number.isNaN(Date.parse(d)) ? new Date(d).toLocaleDateString("en-NG", { day: "numeric", month: "short" }) : String(d ?? i + 1);
    return { label: text, gross: amount, net: amount };
  });
}

export function toLowStock(list = []) {
  return extractList(list).map((p) => ({ id: p.id, name: p.name ?? p.title ?? "Product", stock: num(p.stock ?? p.quantity ?? p.inventory) ?? 0, image: p.thumbnail ?? p.image ?? null }));
}

const STATUS_MAP = [
  [/dispute/i, "disputed"], [/cancel|declin|reject|expired/i, "cancelled"], [/await|release|delivered/i, "awaiting_release"],
  [/complete|done|finish|paid_out/i, "completed"], [/progress|started|ongoing/i, "in_progress"], [/confirm|accept|paid|scheduled|approved/i, "confirmed"], [/pending|request|new/i, "requested"],
];
export const bookingStatus = (s) => STATUS_MAP.find(([re]) => re.test(String(s ?? "")))?.[1] ?? "requested";

export function adaptBooking(b = {}) {
  const price = num(b.total ?? b.amount ?? b.total_amount ?? b.price ?? b.service?.base_price) ?? 0;
  const money = splitBooking(price);
  return {
    id: b.id,
    ref: b.reference ?? b.booking_number ?? `BK-${String(b.id).slice(0, 6).toUpperCase()}`,
    service: b.service_name ?? b.service?.name ?? "Service booking",
    packageName: b.package_name ?? b.package?.name ?? "Standard",
    customer: b.customer_name ?? [b.customer?.firstname, b.customer?.lastname].filter(Boolean).join(" ") ?? b.user?.name ?? "Customer",
    area: b.location ?? b.address ?? "—",
    scheduledAt: b.scheduled_for ?? b.scheduled_at ?? b.date ?? b.created_at,
    status: bookingStatus(b.status),
    respondWithinHours: rules.bookingResponseHours,
    note: b.note ?? b.notes ?? "",
    ...money,
  };
}

export function adaptTransaction(t = {}) {
  const amount = num(t.amount ?? t.total) ?? 0;
  const status = String(t.status ?? "").toLowerCase();
  return { id: t.id, at: t.created_at ?? t.date, label: t.description ?? t.type ?? t.reference ?? "Transaction", amount, status, reference: t.reference ?? null };
}
