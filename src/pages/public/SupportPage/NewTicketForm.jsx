import { useState } from "react";
import { Box, MenuItem, Select, Stack, Typography } from "@mui/material";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";
import { CATEGORIES, PRIORITIES } from "./data";

/** Create a ticket — POST /support-tickets/create { subject, category, priority, message }. */
export default function NewTicketForm({ initialCategory = "order", onCreate }) {
  const { bg, fg, border } = useColor();
  const [form, setForm] = useState({ subject: "", category: initialCategory, priority: "medium", message: "" });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const ok = form.subject.trim().length > 3 && form.message.trim().length > 9;
  const field = { width: "100%", boxSizing: "border-box", px: 1.75, py: 1.3, fontFamily: typefaces.body, fontSize: 15, color: fg.primary, borderRadius: radius[5], backgroundColor: bg.secondary, border: `1px solid ${border.primary}`, outlineColor: palette.accent };

  const submit = async () => {
    setBusy(true);
    const res = await onCreate(form);
    setBusy(false);
    if (res) setForm({ subject: "", category: form.category, priority: "medium", message: "" });
  };

  return (
    <Stack gap={2} sx={{ p: { xs: 2.5, md: 4 }, borderRadius: radius[8], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}` }}>
      <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 22, color: fg.primary }}>Tell us what's going on</Typography>
      <Box component="input" value={form.subject} onChange={set("subject")} placeholder="Subject — e.g. My order hasn't arrived" sx={field} aria-label="Subject" />
      <Stack direction={{ xs: "column", sm: "row" }} gap={2}>
        <Select fullWidth size="small" value={form.category} onChange={set("category")} sx={{ borderRadius: radius[5] }}>{CATEGORIES.map((c) => <MenuItem key={c.id} value={c.id}>{c.label}</MenuItem>)}</Select>
        <Select fullWidth size="small" value={form.priority} onChange={set("priority")} sx={{ borderRadius: radius[5], textTransform: "capitalize" }}>{PRIORITIES.map((p) => <MenuItem key={p} value={p} sx={{ textTransform: "capitalize" }}>{p} priority</MenuItem>)}</Select>
      </Stack>
      <Box component="textarea" rows={6} value={form.message} onChange={set("message")} placeholder="Describe the problem. Include order or booking numbers if you have them." sx={{ ...field, resize: "vertical" }} aria-label="Message" />
      <Box component="button" type="button" disabled={!ok || busy} onClick={submit} sx={{ alignSelf: "flex-start", px: 4, py: 1.4, cursor: "pointer", border: 0, borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 900, color: "#fff", backgroundColor: palette.accent, transition: "transform .2s", "&:hover:not(:disabled)": { transform: "translateY(-3px)" }, "&:disabled": { opacity: 0.5, cursor: "not-allowed" } }}>{busy ? "Sending…" : "Submit ticket"}</Box>
    </Stack>
  );
}
