import { useColor } from "@/contexts/color";

/* ───────────────────────────── helpers ───────────────────────────── */

/** @param {"success"|"warning"|"danger"|"info"|"neutral"|"primary"|"accent"} tone */
export function useTone(tone) {
  const { status } = useColor();
  const key = { success: "success", warning: "warning", danger: "error", info: "info", neutral: "neutral", primary: "primary", accent: "accent" }[tone] ?? "neutral";
  return status[key];
}

/* ───────────────────────────── formatting ───────────────────────────── */

export function timeUntil(iso) {
  const ms = new Date(iso).getTime() - Date.now();
  const abs = Math.abs(ms);
  const h = Math.round(abs / 3600000);
  const d = Math.floor(h / 24);
  const text = d >= 2 ? `${d} days` : h >= 1 ? `${h}h` : `${Math.max(1, Math.round(abs / 60000))}m`;
  return ms >= 0 ? `in ${text}` : `${text} ago`;
}

export function formatWhen(iso) {
  const d = new Date(iso);
  return `${d.toLocaleDateString("en-NG", { weekday: "short", day: "numeric", month: "short" })} · ${d.toLocaleTimeString("en-NG", { hour: "numeric", minute: "2-digit" })}`;
}
