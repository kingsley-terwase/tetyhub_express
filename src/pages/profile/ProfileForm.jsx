import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { ActionButton, FieldInput, ImageField, Panel, PanelSkeleton, SelectInput } from "@/components/dashboard";
import { useProfile, useUpdateProfile } from "@/Hooks/account";
import { useColor } from "@/contexts/color";
import { formatDate } from "@/lib/format";

const GENDERS = [{ value: "male", label: "Male" }, { value: "female", label: "Female" }, { value: "other", label: "Prefer not to say" }];
const toInputDate = (v) => (v ? String(v).slice(0, 10) : "");

/** Personal details. GET /profile · PATCH /profile/update */
export default function ProfileForm() {
  const { fg } = useColor();
  const { data, loading, error } = useProfile();
  if (loading) return <PanelSkeleton height={380} />;
  if (error) return <Panel><Typography sx={{ color: fg.secondary }}>{error}</Typography></Panel>;
  // key → the form re-initialises from the server copy after every successful save
  return <ProfileFields key={`${data?.id}-${data?.updated_at}`} data={data} />;
}

function ProfileFields({ data }) {
  const { run, busy } = useUpdateProfile();
  const [f, setF] = useState({ firstname: data?.firstname ?? "", lastname: data?.lastname ?? "", phone: data?.phone ?? "", gender: data?.gender ?? "", dob: toInputDate(data?.dob) });
  const [avatar, setAvatar] = useState(null); // new data URL, only when changed
  const [preview, setPreview] = useState(data?.avatar ?? null);
  const [touched, setTouched] = useState(false);
  const set = (k) => (v) => { setTouched(true); setF((s) => ({ ...s, [k]: v })); };

  const valid = f.firstname.trim() && f.lastname.trim();
  const save = () => run({ firstname: f.firstname.trim(), lastname: f.lastname.trim(), phone: f.phone.trim(), gender: f.gender, dob: f.dob, ...(avatar ? { avatar } : {}) });

  return (
    <Panel title="Personal details" subtitle={data?.created_at ? `Member since ${formatDate(data.created_at)}` : undefined}>
      <Stack gap={2.5} component="form" onSubmit={(e) => { e.preventDefault(); if (valid && !busy) save(); }}>
        <ImageField label="Profile photo" round value={preview} onChange={(url) => { setAvatar(url); setPreview(url); setTouched(true); }} />
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
          <FieldInput label="First name" value={f.firstname} onChange={set("firstname")} error={touched && !f.firstname.trim() ? "Required" : ""} />
          <FieldInput label="Last name" value={f.lastname} onChange={set("lastname")} error={touched && !f.lastname.trim() ? "Required" : ""} />
          <FieldInput label="Email" value={data?.email ?? ""} inputProps={{ readOnly: true }} helper="Email can't be changed here." sx={{ opacity: 0.8 }} />
          <FieldInput label="Phone number" value={f.phone} onChange={set("phone")} placeholder="+234…" type="tel" />
          <SelectInput label="Gender" value={f.gender} onChange={set("gender")} options={GENDERS} placeholder="Select…" />
          <FieldInput label="Date of birth" type="date" value={f.dob} onChange={set("dob")} />
        </Box>
        <Stack direction="row" justifyContent="flex-end"><ActionButton type="submit" disabled={!valid || !touched || busy}>{busy ? "Saving…" : "Save changes"}</ActionButton></Stack>
      </Stack>
    </Panel>
  );
}
