import { create } from "zustand";
import { persist } from "zustand/middleware";
import { buildSeed } from "./seed";

/**
 * DEMO BACKEND for Ads & Campaigns. Everything the ad screens read or write goes through this store
 * (persisted in localStorage), exposed to components ONLY via src/Hooks/ads.js.
 * When the API is ready, replace the hook bodies — no component changes needed (see docs/ADS.md).
 */
const NAME = "tetyhub_ads_demo_v1";
const uid = (p) => `${p}_${Math.random().toString(36).slice(2, 8)}`;
const now = () => new Date().toISOString();
const today = () => now().slice(0, 10);
const ev = (type, note) => ({ at: now(), type, note });
const touch = (c, patch, event) => ({ ...c, ...patch, updatedAt: now(), history: event ? [...c.history, event] : c.history });

export const useAdsStore = create(
  persist(
    (set, get) => ({
      ...buildSeed(),
      seededAt: now(),

      /* ───── vendor / admin: campaigns ───── */
      createCampaign: (input) => {
        const s = get();
        const approved = input.house || s.settings.autoApprove;
        const c = {
          id: uid("cmp"), vendorId: input.house ? null : "$me", house: Boolean(input.house), advertiser: input.advertiser, name: input.name,
          placements: input.placements, creative: input.creative, startsAt: input.startsAt, endsAt: input.endsAt,
          approval: approved ? "approved" : "pending", paused: false, rejectReason: "", paid: input.paid ?? 0, quote: input.quote,
          createdAt: now(), updatedAt: now(), stats: { impressions: 0, clicks: 0 }, daily: [],
          history: [ev("submitted", input.house ? "Created by TetyHub" : "Campaign submitted"), ...(approved ? [ev("approved", input.house ? "Published" : "Auto-approved")] : [])],
        };
        const pay = !input.house && input.paid > 0 ? [{ id: uid("pay"), vendorId: "$me", campaignId: c.id, campaignName: c.name, amount: input.paid, method: input.method, at: now(), kind: "campaign" }] : [];
        set({ campaigns: [c, ...s.campaigns], payments: [...pay, ...s.payments], credits: input.method === "credits" ? s.credits - (input.paid ?? 0) : s.credits });
        return c;
      },
      updateCampaign: (id, patch) => set((s) => ({ campaigns: s.campaigns.map((c) => (c.id === id ? touch(c, patch) : c)) })),
      resubmit: (id, patch) => set((s) => ({ campaigns: s.campaigns.map((c) => (c.id === id ? touch(c, { ...patch, approval: s.settings.autoApprove ? "approved" : "pending", rejectReason: "" }, ev("resubmitted", "Edited and sent for review")) : c)) })),
      setApproval: (id, approval, reason = "") => set((s) => ({ campaigns: s.campaigns.map((c) => (c.id === id ? touch(c, { approval, rejectReason: approval === "rejected" ? reason : "" }, ev(approval, approval === "approved" ? "Approved by TetyHub" : reason || "Rejected")) : c)) })),
      togglePause: (id) => set((s) => ({ campaigns: s.campaigns.map((c) => (c.id === id ? touch(c, { paused: !c.paused }, ev(c.paused ? "resumed" : "paused", c.paused ? "Resumed" : "Paused")) : c)) })),
      cancelCampaign: (id) => set((s) => {
        const c = s.campaigns.find((x) => x.id === id);
        const refund = c && c.approval !== "approved" ? c.paid : 0; // unreviewed campaigns are refunded in full
        return { campaigns: s.campaigns.map((x) => (x.id === id ? touch(x, { cancelled: true }, ev("cancelled", refund ? "Cancelled · refunded to ad credits" : "Cancelled")) : x)), credits: s.credits + refund };
      }),
      removeCampaign: (id) => set((s) => ({ campaigns: s.campaigns.filter((c) => c.id !== id) })),

      /* ───── tracking (called by <AdSlot/> and the popup) ───── */
      track: (id, type) => set((s) => ({
        campaigns: s.campaigns.map((c) => {
          if (c.id !== id) return c;
          const key = type === "click" ? "clicks" : "impressions";
          const daily = c.daily.length && c.daily[c.daily.length - 1].d === today() ? [...c.daily] : [...c.daily, { d: today(), i: 0, c: 0 }].slice(-14);
          const last = { ...daily[daily.length - 1] };
          last[type === "click" ? "c" : "i"] += 1;
          daily[daily.length - 1] = last;
          return { ...c, stats: { ...c.stats, [key]: c.stats[key] + 1 }, daily };
        }),
      })),

      /* ───── money ───── */
      topUp: (amount, method = "card") => set((s) => ({ credits: s.credits + amount, payments: [{ id: uid("pay"), vendorId: "$me", amount, method, at: now(), kind: "topup", campaignName: "Ad credits top-up" }, ...s.payments] })),

      /* ───── admin: catalogue & rules ───── */
      updatePlacement: (id, patch) => set((s) => ({ placements: s.placements.map((p) => (p.id === id ? { ...p, ...patch } : p)) })),
      updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
      resetDemo: () => set({ ...buildSeed(), seededAt: now() }),
    }),
    { name: NAME, version: 1 },
  ),
);

/* Keep a second browser tab (e.g. admin next to vendor) in sync during a live demo. */
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => { if (e.key === NAME) useAdsStore.persist.rehydrate(); });
}
