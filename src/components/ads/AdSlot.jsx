import { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";
import { useAdSettings, usePlacement, useSlotCampaigns } from "@/Hooks/ads";
import { useAdsStore } from "@/services/ads/store";
import AdCreative from "./AdCreative";
import { useAdClick } from "./useAdClick";

/**
 * Drop an ad into any page:  <AdSlot placement="home-billboard" />
 * Picks the live campaigns for that placement, rotates them, counts a view once ≥40% is on
 * screen for 0.7s, counts clicks, and renders nothing when there is nothing to show.
 */
export default function AdSlot({ placement, sx, preview = false }) {
  const campaigns = useSlotCampaigns(placement);
  const meta = usePlacement(placement);
  const { rotationMs } = useAdSettings();
  const go = useAdClick();
  const ref = useRef(null);
  const seen = useRef(new Set());
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const has = campaigns.length > 0;
  const idx = has ? i % campaigns.length : 0;
  const current = campaigns[idx];

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && e.intersectionRatio >= 0.4), { threshold: [0, 0.4, 0.7] });
    io.observe(el);
    return () => io.disconnect();
  }, [has]);

  useEffect(() => {
    if (preview || !visible || !current || seen.current.has(current.id)) return undefined;
    const t = setTimeout(() => { seen.current.add(current.id); useAdsStore.getState().track(current.id, "impression"); }, 700);
    return () => clearTimeout(t);
  }, [visible, current, preview]);

  useEffect(() => {
    if (campaigns.length < 2 || paused) return undefined;
    const t = setTimeout(() => setI((n) => n + 1), rotationMs);
    return () => clearTimeout(t);
  }, [campaigns.length, paused, rotationMs, i]);

  if (!has || !meta) return null;
  return (
    <Box component="aside" ref={ref} aria-label="Advertisement" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} sx={{ position: "relative", width: "100%", ...sx }}>
      <AdCreative key={current.id} creative={current.creative} advertiser={current.advertiser} format={meta.format} onClick={() => go(current)} />
      {campaigns.length > 1 && (
        <Box sx={{ position: "absolute", zIndex: 4, left: "50%", bottom: 8, transform: "translateX(-50%)", display: "flex", gap: 0.75, p: "4px 8px", borderRadius: 99, backgroundColor: "rgba(8,16,38,.35)", backdropFilter: "blur(6px)" }}>
          {campaigns.map((c, n) => <Box key={c.id} component="button" type="button" aria-label={`Show ad ${n + 1}`} onClick={() => setI(n)} sx={{ p: 0, border: 0, cursor: "pointer", height: 6, width: n === idx ? 18 : 6, borderRadius: 3, backgroundColor: "#fff", opacity: n === idx ? 1 : 0.5, transition: "all .3s" }} />)}
        </Box>
      )}
    </Box>
  );
}
