/** Campaign lifecycle. `approval` + `paused` + dates → one display status. */
export const STATUS_META = {
  draft: { label: "Draft", tone: "neutral" },
  pending: { label: "In review", tone: "warning" },
  scheduled: { label: "Scheduled", tone: "info" },
  active: { label: "Live", tone: "success" },
  paused: { label: "Paused", tone: "neutral" },
  rejected: { label: "Rejected", tone: "danger" },
  ended: { label: "Ended", tone: "neutral" },
  cancelled: { label: "Cancelled", tone: "neutral" },
};

export function campaignStatus(c, now = Date.now()) {
  if (c.cancelled) return "cancelled";
  if (c.approval === "draft") return "draft";
  if (c.approval === "pending") return "pending";
  if (c.approval === "rejected") return "rejected";
  if (new Date(c.endsAt).getTime() < now) return "ended";
  if (c.paused) return "paused";
  if (new Date(c.startsAt).getTime() > now) return "scheduled";
  return "active";
}

export const isLive = (c, now) => campaignStatus(c, now) === "active";
export const ctr = (s) => (s?.impressions ? (s.clicks / s.impressions) * 100 : 0);
export const sumStats = (list) => list.reduce((a, c) => ({ impressions: a.impressions + (c.stats?.impressions ?? 0), clicks: a.clicks + (c.stats?.clicks ?? 0) }), { impressions: 0, clicks: 0 });
export const compact = (n) => new Intl.NumberFormat("en-NG", { notation: "compact", maximumFractionDigits: 1 }).format(n ?? 0);

/** Words that get a creative flagged in review (admin can edit the list in Settings). */
export const DEFAULT_BANNED = ["guaranteed cure", "100% cure", "miracle", "lose 10kg", "get rich quick", "double your money"];
export const policyIssues = (creative, banned = DEFAULT_BANNED) => {
  const text = `${creative.headline} ${creative.body} ${creative.badge}`.toLowerCase();
  const hits = banned.filter((w) => w && text.includes(w.toLowerCase()));
  const issues = hits.map((w) => `Contains a restricted claim: “${w}”`);
  if (!creative.headline?.trim()) issues.push("Headline is empty");
  if ((creative.headline ?? "").length > 60) issues.push("Headline is longer than 60 characters");
  return issues;
};
