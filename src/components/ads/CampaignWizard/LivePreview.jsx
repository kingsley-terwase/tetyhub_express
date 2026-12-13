import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { PillTabs, Panel } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { useAdPlacements } from "@/Hooks/ads";
import AdCreative from "../AdCreative";
import ModalView from "../CampaignModal/ModalView";
import Scaled from "../SitePreview/Scaled";

/** Sticky "what shoppers will see" panel that follows the form. */
export default function LivePreview({ form, advertiser, endsAt }) {
  const { fg } = useColor();
  const all = useAdPlacements();
  const chosen = form.placements.map((id) => all.find((p) => p.id === id)).filter(Boolean);
  const [tab, setTab] = useState(null);
  const spot = chosen.find((p) => p.id === tab) ?? chosen[0];
  const format = spot?.format ?? "billboard";
  const campaign = { id: "preview", creative: form.creative, advertiser, endsAt };
  return (
    <Panel title="Live preview" subtitle={spot ? `${spot.name}` : "Pick a placement to see the exact shape"}>
      <Stack gap={1.5}>
        {chosen.length > 1 && <PillTabs value={spot.id} onChange={setTab} tabs={chosen.map((p) => ({ id: p.id, label: p.name.split(" · ")[0] + (p.name.includes("·") ? ` · ${p.name.split(" · ")[1]}` : "") }))} />}
        <Box sx={{ maxWidth: format === "rectangle" ? 320 : format === "card" ? 280 : "100%" }}>
          {format === "modal" ? <Scaled baseWidth={960}><ModalView campaign={campaign} inline onClose={() => {}} onCta={() => {}} /></Scaled> : <AdCreative creative={form.creative} advertiser={advertiser} format={format} />}
        </Box>
        <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>Updates as you type. The ad adapts to phones automatically.</Typography>
      </Stack>
    </Panel>
  );
}
