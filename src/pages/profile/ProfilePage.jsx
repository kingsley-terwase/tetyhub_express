import { useState } from "react";
import { Box, Stack } from "@mui/material";
import { useSearchParams } from "react-router-dom";
import { PageHeader, PillTabs } from "@/components/dashboard";
import { useAuthStore } from "@/store/auth";
import { isCustomerRole } from "@/lib/roles";
import ActivityPanel from "./ActivityPanel";
import AddressBook from "./AddressBook";
import ProfileForm from "./ProfileForm";
import SessionsPanel from "./SessionsPanel";

/** Dashboard "My profile" for every role (customers also get their address book). */
export default function ProfilePage() {
  const permission = useAuthStore((s) => s.permission);
  const [params, setParams] = useSearchParams();
  const tabs = [{ id: "profile", label: "Profile" }, ...(isCustomerRole(permission) ? [{ id: "addresses", label: "Addresses" }] : []), { id: "security", label: "Security" }, { id: "activity", label: "Activity" }];
  const [tab, setTab] = useState(tabs.some((t) => t.id === params.get("tab")) ? params.get("tab") : "profile");
  const change = (v) => { setTab(v); setParams({ tab: v }, { replace: true }); };
  return (
    <Box sx={{ maxWidth: 900, mx: "auto" }}>
      <PageHeader eyebrow="Account" title="My profile" subtitle="Your details, saved addresses and sign-in security." />
      <Stack gap={2.5}>
        <PillTabs tabs={tabs} value={tab} onChange={change} />
        {tab === "profile" && <ProfileForm />}
        {tab === "addresses" && <AddressBook />}
        {tab === "security" && <SessionsPanel />}
        {tab === "activity" && <ActivityPanel />}
      </Stack>
    </Box>
  );
}
