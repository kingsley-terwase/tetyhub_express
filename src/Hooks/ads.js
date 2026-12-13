// @ts-nocheck
import { useMemo } from "react";
import { useAdsStore } from "@/services/ads/store";
import { campaignStatus } from "@/services/ads/status";
import { quote } from "@/services/ads/pricing";

/**
 * THE seam between the ad screens and the data source.
 * Today every hook reads the local demo store. When the API is live, swap each body for
 * useApiQuery / useApiMutation calls that return the same shapes (documented in docs/ADS.md).
 */
const withStatus = (c) => ({ ...c, status: campaignStatus(c) });
const isMine = (c) => c.vendorId === "$me";

export function useAdCampaigns() {
  const raw = useAdsStore((s) => s.campaigns);
  return useMemo(() => raw.map(withStatus), [raw]);
}

export function useMyCampaigns() {
  const all = useAdCampaigns();
  return useMemo(() => all.filter((c) => isMine(c) && c.status !== "cancelled"), [all]);
}

export const useAdCampaign = (id) => {
  const all = useAdCampaigns();
  return useMemo(() => all.find((c) => c.id === id) ?? null, [all, id]);
};

export const useAdPlacements = ({ forVendors = false } = {}) => {
  const list = useAdsStore((s) => s.placements);
  return useMemo(() => (forVendors ? list.filter((p) => !p.houseOnly) : list), [list, forVendors]);
};

export const usePlacement = (id) => useAdsStore((s) => s.placements.find((p) => p.id === id) ?? null);
export const useAdSettings = () => useAdsStore((s) => s.settings);
export const useAdCredits = () => useAdsStore((s) => s.credits);
export const useAdPayments = () => useAdsStore((s) => s.payments);

/** Campaigns that should be on screen in one placement right now (paid first, TetyHub's own fill the rest). */
export function useSlotCampaigns(placementId) {
  const all = useAdCampaigns();
  const placement = useAdsStore((s) => s.placements.find((p) => p.id === placementId));
  const fallback = useAdsStore((s) => s.settings.houseFallback);
  const list = useMemo(() => {
    if (!placement?.enabled) return [];
    const live = all.filter((c) => c.status === "active" && c.placements.includes(placementId));
    const paid = live.filter((c) => !c.house).slice(0, placement.slots);
    const house = fallback ? live.filter((c) => c.house).slice(0, Math.max(0, placement.slots - paid.length) || (paid.length ? 0 : 1)) : [];
    return placementId === "home-modal" ? [...house, ...paid] : [...paid, ...house]; // the popup opens with TetyHub's own headline offer
  }, [all, placement, placementId, fallback]);
  const sig = list.map((c) => `${c.id}:${c.updatedAt}`).join("|");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => list, [sig]);
}

/** How many live campaigns already occupy each placement (for the "2 of 3 slots taken" hint). */
export function useSlotUsage() {
  const all = useAdCampaigns();
  return useMemo(() => {
    const used = {};
    all.filter((c) => !c.house && ["active", "scheduled", "pending"].includes(c.status)).forEach((c) => c.placements.forEach((id) => { used[id] = (used[id] ?? 0) + 1; }));
    return used;
  }, [all]);
}

export function useAdQuote(placementIds, days) {
  const placements = useAdsStore((s) => s.placements);
  const settings = useAdsStore((s) => s.settings);
  return useMemo(() => quote({ placementIds, days, placements, settings }), [placementIds, days, placements, settings]);
}

/** Merge several campaigns' 14-day series into one chart-ready array. */
export function mergeDaily(list) {
  const map = new Map();
  list.forEach((c) => c.daily.forEach((x) => {
    const row = map.get(x.d) ?? { d: x.d, impressions: 0, clicks: 0 };
    row.impressions += x.i; row.clicks += x.c; map.set(x.d, row);
  }));
  return [...map.values()].sort((a, b) => a.d.localeCompare(b.d)).map((r) => ({ ...r, label: new Date(r.d).toLocaleDateString("en-NG", { day: "numeric", month: "short" }) }));
}

/** Stable action bag — each is a plain function today, a mutation tomorrow. */
export function useAdActions() {
  const s = useAdsStore.getState();
  return {
    createCampaign: s.createCampaign, updateCampaign: s.updateCampaign, resubmit: s.resubmit, setApproval: s.setApproval,
    togglePause: s.togglePause, cancelCampaign: s.cancelCampaign, removeCampaign: s.removeCampaign, track: s.track,
    topUp: s.topUp, updatePlacement: s.updatePlacement, updateSettings: s.updateSettings, resetDemo: s.resetDemo,
  };
}
