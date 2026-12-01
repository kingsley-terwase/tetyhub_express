// @ts-nocheck
/** Shared display helpers (money, dates, names) used by the account, orders and admin screens. */

/** ₦ for NGN, otherwise the ISO code; accepts numbers or numeric strings ("15000.00"). */
export function formatMoney(amount, currency = "NGN") {
  const n = Number(amount) || 0;
  const code = String(currency || "NGN").toUpperCase();
  return code === "NGN"
    ? `₦${new Intl.NumberFormat("en-NG", { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(n)}`
    : new Intl.NumberFormat("en-NG", { style: "currency", currency: code }).format(n);
}

export function formatDate(iso, opts = { day: "numeric", month: "short", year: "numeric" }) {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-NG", opts);
}

export function formatDateTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return `${formatDate(iso)} · ${d.toLocaleTimeString("en-NG", { hour: "numeric", minute: "2-digit" })}`;
}

/** "2h ago", "3d ago" — falls back to the date after a week. */
export function timeAgo(iso) {
  if (!iso) return "";
  const ms = Date.now() - new Date(iso).getTime();
  const m = Math.round(ms / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  return d < 8 ? `${d}d ago` : formatDate(iso);
}

export const fullName = (u) => [u?.firstname, u?.lastname].filter(Boolean).join(" ").trim() || u?.email || "—";

export const initialsOf = (u) => (fullName(u) || "?").trim().charAt(0).toUpperCase();

/** Parses API JSON-in-a-string fields (notification metadata, log details) safely. */
export function safeJson(value, fallback = {}) {
  if (value && typeof value === "object") return value;
  try { return JSON.parse(value) ?? fallback; } catch { return fallback; }
}
