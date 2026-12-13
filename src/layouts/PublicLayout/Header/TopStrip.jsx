import { useEffect, useMemo, useRef, useState } from "react";
import { Box, Stack } from "@mui/material";
import { Chat24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { identity } from "@/config/brand";
import { palette } from "@/lib/theme";
import { useSlotCampaigns } from "@/Hooks/ads";
import { useAdClick } from "@/components/ads/useAdClick";
import { useAdsStore } from "@/services/ads/store";
import { STRIP_MESSAGES } from "./data";

/** Slim brand strip above the header: rotating trust messages, with sponsored messages mixed in. */
export default function TopStrip() {
  const navigate = useNavigate();
  const go = useAdClick();
  const ads = useSlotCampaigns("top-strip");
  const [i, setI] = useState(0);
  const seen = useRef(new Set());

  const items = useMemo(() => {
    const out = [];
    STRIP_MESSAGES.forEach((text, k) => { out.push({ text }); if (ads[k]) out.push({ ad: ads[k] }); });
    ads.slice(STRIP_MESSAGES.length).forEach((ad) => out.push({ ad }));
    return out;
  }, [ads]);
  const item = items[i % items.length];

  useEffect(() => {
    const t = window.setInterval(() => setI((n) => n + 1), 3800);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const id = item?.ad?.id;
    if (!id || seen.current.has(id)) return undefined;
    const t = setTimeout(() => { seen.current.add(id); useAdsStore.getState().track(id, "impression"); }, 900);
    return () => clearTimeout(t);
  }, [item]);

  const c = item?.ad?.creative;
  return (
    <Box sx={{ color: "#fff", fontSize: 13, fontWeight: 600, backgroundColor: palette.primaryDark }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ maxWidth: 1400, mx: "auto", px: { xs: 2, md: 4 }, height: 36 }}>
        <Box component="button" type="button" onClick={() => navigate("/sell")} sx={{ display: { xs: "none", md: "block" }, border: 0, background: "none", cursor: "pointer", color: palette.accent, fontWeight: 800, fontFamily: "inherit", fontSize: 13 }}>
          Sell on TetyHub
        </Box>
        <Box key={i} className="th-slide-up" sx={{ flexGrow: 1, textAlign: { xs: "left", md: "center" }, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {item?.ad ? (
            <Box component="button" type="button" onClick={() => go(item.ad)} aria-label={`Sponsored: ${c.headline}`} sx={{ border: 0, background: "none", cursor: "pointer", color: "inherit", font: "inherit", maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              <Box component="span" sx={{ mr: 1, px: 0.75, py: 0.1, borderRadius: "6px", fontSize: 10, fontWeight: 900, backgroundColor: palette.accent, color: "#2B1600" }}>Ad</Box>
              {c.badge ? `${c.badge} · ` : ""}{c.headline}{" "}
              <Box component="span" sx={{ color: palette.accent, fontWeight: 900, textDecoration: "underline", textUnderlineOffset: "3px" }}>{c.cta}</Box>
            </Box>
          ) : item?.text}
        </Box>
        <Box component="a" href={`https://wa.me/${identity.whatsapp}`} target="_blank" rel="noreferrer" sx={{ display: { xs: "none", sm: "inline-flex" }, alignItems: "center", gap: 0.75, color: "#fff", textDecoration: "none", "&:hover": { color: palette.accent } }}>
          <Chat24Regular style={{ fontSize: 16 }} /> WhatsApp support
        </Box>
      </Stack>
    </Box>
  );
}
