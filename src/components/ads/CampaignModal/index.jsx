import { useEffect, useRef, useState } from "react";
import { Modal } from "@mui/material";
import { useAdsStore } from "@/services/ads/store";
import { useAdClick } from "../useAdClick";
import ModalView from "./ModalView";

/**
 * Popup shell: backdrop, focus trap, Esc/backdrop close, offer carousel, impression + click tracking.
 * `campaigns` = one or more campaign objects. `preview` skips tracking (vendor/admin previews).
 */
export default function CampaignModal({ open, campaigns, onClose, preview = false, rotateMs = 8000 }) {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const seen = useRef(new Set());
  const go = useAdClick();
  const count = campaigns.length;
  const current = campaigns[Math.min(i, count - 1)];

  useEffect(() => {
    if (!open || preview || !current || seen.current.has(current.id)) return;
    seen.current.add(current.id);
    useAdsStore.getState().track(current.id, "impression");
  }, [open, preview, current]);
  useEffect(() => {
    if (!open || count < 2 || hover) return undefined;
    const t = setTimeout(() => setI((n) => (n + 1) % count), rotateMs);
    return () => clearTimeout(t);
  }, [open, count, hover, i, rotateMs]);

  if (!current) return null;
  const close = () => { setI(0); onClose(); };
  const cta = () => { if (!preview) go(current); close(); };
  return (
    <Modal open={open} onClose={close} sx={{ zIndex: 1400 }} slotProps={{ backdrop: { sx: { backgroundColor: "rgba(5, 12, 30, .66)", backdropFilter: "blur(5px)" } } }}>
      <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{ outline: 0 }}>
        <ModalView campaign={current} onClose={close} onCta={cta} index={i} total={count} onStep={(d) => setI((n) => (n + d + count) % count)} label={preview ? "Preview" : "Sponsored"} />
      </div>
    </Modal>
  );
}
