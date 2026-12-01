import { useState } from "react";
import { Box, Stack } from "@mui/material";
import { ActionButton, FieldInput, Panel, PanelSkeleton } from "@/components/dashboard";
import { usePublicStore, useUpdateStore } from "@/Hooks/vendorAccount";
import { useAuthStore } from "@/store/auth";

const FIELDS = ["store_name", "description", "email", "phone_one", "phone_two", "website", "whatsapp", "facebook", "instagram", "twitter", "linkedIn", "snapchat", "address", "city", "state", "postal_code", "terms_and_conditions", "privacy_policy"];
const EMPTY = Object.fromEntries(FIELDS.map((k) => [k, ""]));
const grid = { display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } };

/** Store profile shown on your public page. PATCH /vendor/settings/update (prefilled from GET /vendor/:id when available). */
export default function StoreForm() {
  const user = useAuthStore((s) => s.user);
  const { data, loading } = usePublicStore(user?.vendor_id ?? user?.id);
  if (loading) return <PanelSkeleton height={420} />;
  return <StoreFields key={data ? "loaded" : "blank"} data={data} />;
}

const initial = (data) => {
  const src = data?.settings ?? data?.vendor ?? data;
  if (!src || typeof src !== "object") return EMPTY;
  return Object.fromEntries(FIELDS.map((k) => [k, src[k] ?? src[k.replace(/_([a-z])/g, (_, c) => c.toUpperCase())] ?? ""]));
};

function StoreFields({ data }) {
  const { run, busy } = useUpdateStore();
  const [f, setF] = useState(() => initial(data));
  const [touched, setTouched] = useState(false);
  const set = (k) => (v) => { setTouched(true); setF((s) => ({ ...s, [k]: v })); };

  const text = (k, label, extra = {}) => <FieldInput key={k} label={label} value={f[k]} onChange={set(k)} {...extra} />;
  const country = { country_id: data?.country_id ?? data?.settings?.country_id };

  return (
    <Stack gap={2.5} component="form" onSubmit={(e) => { e.preventDefault(); if (touched && !busy) run({ ...f, ...country }); }}>
      <Panel title="Store details" subtitle="What buyers see at the top of your store page.">
        <Stack gap={2}>{text("store_name", "Store name")}{text("description", "About your store", { multiline: true, rows: 4 })}</Stack>
      </Panel>
      <Panel title="Contact & social">
        <Box sx={grid}>
          {text("email", "Support email", { type: "email" })}{text("website", "Website", { placeholder: "https://" })}
          {text("phone_one", "Phone", { type: "tel" })}{text("phone_two", "Alternative phone", { type: "tel" })}
          {text("whatsapp", "WhatsApp")}{text("instagram", "Instagram")}{text("facebook", "Facebook")}{text("twitter", "Twitter / X")}{text("linkedIn", "LinkedIn")}{text("snapchat", "Snapchat")}
        </Box>
      </Panel>
      <Panel title="Location">
        <Stack gap={2}>{text("address", "Street address")}<Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)" } }}>{text("city", "City")}{text("state", "State")}{text("postal_code", "Postal code")}</Box></Stack>
      </Panel>
      <Panel title="Store policies" subtitle="Shown to buyers before they purchase.">
        <Stack gap={2}>{text("terms_and_conditions", "Terms & conditions", { multiline: true, rows: 5 })}{text("privacy_policy", "Privacy policy", { multiline: true, rows: 5 })}</Stack>
      </Panel>
      <Stack direction="row" justifyContent="flex-end"><ActionButton type="submit" disabled={!touched || busy}>{busy ? "Saving…" : "Save store settings"}</ActionButton></Stack>
    </Stack>
  );
}
