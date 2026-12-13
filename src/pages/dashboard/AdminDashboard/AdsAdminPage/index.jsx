import { useState } from "react";
import { Box } from "@mui/material";
import { Add20Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { ActionButton, PageHeader, PillTabs } from "@/components/dashboard";
import { useAdCampaigns } from "@/Hooks/ads";
import CampaignsTab from "./CampaignsTab";
import OverviewTab from "./OverviewTab";
import PlacementsTab from "./PlacementsTab";
import SettingsTab from "./SettingsTab";

/** Super admin → Ads & Campaigns. Data: Hooks/ads.js (demo store today, API later). */
export default function AdsAdminPage() {
  const navigate = useNavigate();
  const list = useAdCampaigns();
  const [tab, setTab] = useState("overview");
  const [review, setReview] = useState(0);
  const pending = list.filter((c) => c.status === "pending").length;
  return (
    <Box sx={{ maxWidth: 1360, mx: "auto" }}>
      <PageHeader eyebrow="Marketing" title="Ads & campaigns" subtitle="Review seller campaigns, set prices for every spot, and run TetyHub's own promotions."
        actions={<ActionButton icon={Add20Regular} onClick={() => navigate("/dashboard/admin/ads/new")}>New house campaign</ActionButton>} />
      <Box sx={{ mb: 2.5 }}><PillTabs value={tab} onChange={setTab} tabs={[{ id: "overview", label: "Overview" }, { id: "campaigns", label: "Campaigns", count: pending || undefined }, { id: "placements", label: "Placements & pricing" }, { id: "settings", label: "Settings" }]} /></Box>
      {tab === "overview" && <OverviewTab list={list} onReview={() => { setReview((n) => n + 1); setTab("campaigns"); }} />}
      {tab === "campaigns" && <CampaignsTab key={review} list={list} initial={review ? "pending" : "all"} />}
      {tab === "placements" && <PlacementsTab />}
      {tab === "settings" && <SettingsTab />}
    </Box>
  );
}
