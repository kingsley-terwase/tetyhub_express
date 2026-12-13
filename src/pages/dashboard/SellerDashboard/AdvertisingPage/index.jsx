import { useState } from "react";
import { Box, Stack } from "@mui/material";
import { Add20Regular, Eye24Regular, Megaphone24Regular, CursorClick24Regular, Money24Regular, Pulse24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { ActionButton, EmptyState, PageHeader, PillTabs, StatCard } from "@/components/dashboard";
import SitePreview from "@/components/ads/SitePreview";
import { ConfirmActionModal } from "@/components/feature";
import { formatNaira } from "@/config/platform";
import { notification } from "@/lib/notification";
import { useAdActions, useAdCredits, useAdPlacements, useMyCampaigns } from "@/Hooks/ads";
import { compact, ctr, sumStats } from "@/services/ads/status";
import Billing from "./Billing";
import CampaignCard from "./CampaignCard";
import Performance from "./Performance";

/** Seller → Advertising. Data: Hooks/ads.js (demo store today, API later). */
export default function AdvertisingPage() {
  const navigate = useNavigate();
  const list = useMyCampaigns();
  const spots = useAdPlacements();
  const credits = useAdCredits();
  const actions = useAdActions();
  const [tab, setTab] = useState("campaigns");
  const [preview, setPreview] = useState(null);
  const [cancel, setCancel] = useState(null);
  const totals = sumStats(list);
  const live = list.filter((c) => c.status === "active").length;
  const review = list.filter((c) => c.status === "pending").length;

  return (
    <Box sx={{ maxWidth: 1360, mx: "auto" }}>
      <PageHeader eyebrow="Grow" title="Advertising" subtitle="Put your store, products or services in front of shoppers with banners and the landing-page popup."
        actions={<ActionButton icon={Add20Regular} onClick={() => navigate("/dashboard/seller/advertising/new")}>New campaign</ActionButton>} />
      <Box sx={{ display: "grid", gap: 2, mb: 3, gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(5, 1fr)" } }}>
        <StatCard label="Live now" value={live} hint={review ? `${review} in review` : "campaigns"} icon={Megaphone24Regular} />
        <StatCard label="Views" value={compact(totals.impressions)} hint="all time" icon={Eye24Regular} tone="info" />
        <StatCard label="Clicks" value={compact(totals.clicks)} hint="all time" icon={CursorClick24Regular} tone="accent" />
        <StatCard label="Click rate" value={`${ctr(totals).toFixed(1)}%`} hint="clicks ÷ views" icon={Pulse24Regular} tone="success" />
        <StatCard label="Ad credits" value={formatNaira(credits, { compact: true })} hint="available" icon={Money24Regular} tone="warning" onClick={() => setTab("billing")} />
      </Box>
      <Box sx={{ mb: 2.5 }}><PillTabs value={tab} onChange={setTab} tabs={[{ id: "campaigns", label: "Campaigns", count: list.length }, { id: "performance", label: "Performance" }, { id: "billing", label: "Credits & billing" }]} /></Box>
      {tab === "campaigns" && (list.length === 0 ? <EmptyState icon={Megaphone24Regular} title="No campaigns yet" body="Create your first campaign in a few minutes. Pick a spot, design the ad and choose your dates." action={<ActionButton onClick={() => navigate("/dashboard/seller/advertising/new")}>Create a campaign</ActionButton>} /> : (
        <Stack gap={2}>
          {list.map((c) => <CampaignCard key={c.id} c={c} spots={spots} onPreview={() => setPreview(c)} onPause={() => { actions.togglePause(c.id); notification.success(c.paused ? "Campaign resumed" : "Campaign paused"); }} onEdit={() => navigate(`/dashboard/seller/advertising/${c.id}/edit`)} onCancel={() => setCancel(c)} />)}
        </Stack>
      ))}
      {tab === "performance" && <Performance list={list} />}
      {tab === "billing" && <Billing />}
      <SitePreview open={Boolean(preview)} onClose={() => setPreview(null)} campaign={preview} />
      <ConfirmActionModal open={Boolean(cancel)} onClose={() => setCancel(null)} tone="danger" title="Cancel this campaign?" confirmLabel="Cancel campaign"
        description={cancel?.approval === "approved" ? "It stops showing right away. Money for days already running is not refunded." : "It has not gone live yet, so the full amount returns to your ad credits."}
        onConfirm={() => { actions.cancelCampaign(cancel.id); setCancel(null); notification.success("Campaign cancelled"); }} />
    </Box>
  );
}
