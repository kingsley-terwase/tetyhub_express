import { useState } from "react";
import { Box, Stack } from "@mui/material";
import { PageHeader, PillTabs } from "@/components/dashboard";
import { ActivityPanel, ProfileForm, SessionsPanel } from "@/pages/profile";
import StoreForm from "./StoreForm";

const TABS = [{ id: "store", label: "Store" }, { id: "profile", label: "My profile" }, { id: "security", label: "Security" }, { id: "activity", label: "Activity" }];

export default function SellerSettingsPage() {
  const [tab, setTab] = useState("store");
  return (
    <Box sx={{ maxWidth: 900, mx: "auto" }}>
      <PageHeader eyebrow="Account" title="Settings" subtitle="Your store profile, personal details and sign-in security." />
      <Stack gap={2.5}>
        <PillTabs tabs={TABS} value={tab} onChange={setTab} />
        {tab === "store" && <StoreForm />}
        {tab === "profile" && <ProfileForm />}
        {tab === "security" && <SessionsPanel />}
        {tab === "activity" && <ActivityPanel />}
      </Stack>
    </Box>
  );
}
