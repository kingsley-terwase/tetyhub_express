import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Open24Regular } from "@fluentui/react-icons";
import ModalLayout from "@/layouts/ModalLayout";
import { ActionButton, PillTabs } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { useAdPlacements } from "@/Hooks/ads";
import { FORMATS } from "@/services/ads/placements";
import AdCreative from "../AdCreative";
import CampaignModal from "../CampaignModal";
import ModalView from "../CampaignModal/ModalView";
import PageMock from "./PageMock";
import Scaled from "./Scaled";

const URLS = { home: "tetyhub.com", category: "tetyhub.com/category/phones", product: "tetyhub.com/products/iphone-15", list: "tetyhub.com/services", cart: "tetyhub.com/cart", dash: "tetyhub.com/dashboard/seller" };

/** "Preview on site": the creative shown inside a faux browser, one tab per placement it will run on. */
export default function SitePreview({ open, onClose, campaign }) {
  const { border, bg, fg } = useColor();
  const all = useAdPlacements();
  const spots = (campaign?.placements ?? []).map((id) => all.find((p) => p.id === id)).filter(Boolean);
  const [tab, setTab] = useState(null);
  const [popup, setPopup] = useState(false);
  if (!campaign || !spots.length) return null;
  const spot = spots.find((p) => p.id === tab) ?? spots[0];
  const adv = campaign.advertiser;
  const node = spot.format === "modal" ? null : <AdCreative creative={campaign.creative} advertiser={adv} format={spot.format} onClick={() => {}} />;

  return (
    <ModalLayout open={open} onClose={onClose} round={8} width={{ xs: "96%", md: "900px" }} py={4} px={5} title="Preview on site" caption="This is how your ad will look to shoppers. Nothing here is live.">
      <Stack gap={2}>
        <PillTabs value={spot.id} onChange={setTab} tabs={spots.map((p) => ({ id: p.id, label: p.name }))} />
        <Typography sx={{ fontSize: 13, color: fg.secondary }}>{spot.tagline} · {FORMATS[spot.format].label} · {FORMATS[spot.format].size}</Typography>
        <Box sx={{ borderRadius: "14px", overflow: "hidden", border: `1px solid ${border.primary}`, backgroundColor: bg.tertiary }}>
          <Stack direction="row" alignItems="center" gap={1} sx={{ px: 1.5, py: 1, backgroundColor: bg.secondary, borderBottom: `1px solid ${border.secondary}` }}>
            {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <Box key={c} sx={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: c }} />)}
            <Box sx={{ ml: 1, px: 1.5, py: 0.3, borderRadius: 99, fontSize: 12, color: fg.tertiary, backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}` }}>{URLS[spot.wire]}</Box>
          </Stack>
          {spot.format === "modal" ? (
            <Box sx={{ position: "relative" }}>
              <Box sx={{ opacity: 0.35, pointerEvents: "none" }}><PageMock where="home" wire="home" slot={null} /></Box>
              <Box sx={{ position: "absolute", inset: 0, p: 1.5, backgroundColor: "rgba(5,12,30,.55)", display: "grid", placeItems: "center" }}><Box sx={{ width: "100%" }}><Scaled baseWidth={960}><ModalView campaign={campaign} inline onClose={() => {}} onCta={() => {}} /></Scaled></Box></Box>
            </Box>
          ) : <PageMock where={spot.id} wire={spot.wire} slot={node} />}
        </Box>
        {spot.format === "modal" && <ActionButton variant="outline" icon={Open24Regular} onClick={() => setPopup(true)} sx={{ alignSelf: "flex-start" }}>Open full-size popup</ActionButton>}
      </Stack>
      <CampaignModal open={popup} campaigns={[campaign]} preview onClose={() => setPopup(false)} />
    </ModalLayout>
  );
}
