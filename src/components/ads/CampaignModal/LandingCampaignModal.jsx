import { useEffect, useState } from "react";
import { useAdSettings, useSlotCampaigns } from "@/Hooks/ads";
import CampaignModal from "./index";
import { canShowLanding, markLandingShown } from "./frequency";

/** Mount once on the landing page: opens the campaign popup moments after the page appears. */
export default function LandingCampaignModal() {
  const campaigns = useSlotCampaigns("home-modal");
  const { modal } = useAdSettings();
  const [open, setOpen] = useState(false);
  const ready = modal.enabled && campaigns.length > 0;

  useEffect(() => {
    if (!ready || !canShowLanding(modal.frequency)) return undefined;
    const t = setTimeout(() => { markLandingShown(); setOpen(true); }, modal.delayMs);
    return () => clearTimeout(t);
  }, [ready, modal.delayMs, modal.frequency]);

  return <CampaignModal open={open && ready} campaigns={campaigns} onClose={() => setOpen(false)} />;
}
