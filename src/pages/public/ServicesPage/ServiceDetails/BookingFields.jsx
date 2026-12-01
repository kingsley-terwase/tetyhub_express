import { Box, Stack } from "@mui/material";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";

/** Date, time, address and note inputs for a booking request. */
export default function BookingFields({ form, setForm }) {
  const { bg, fg, border } = useColor();
  const field = { width: "100%", boxSizing: "border-box", px: 1.75, py: 1.15, fontFamily: typefaces.body, fontSize: 15, color: fg.primary, borderRadius: radius[5], backgroundColor: bg.secondary, border: `1px solid ${border.primary}`, outlineColor: palette.accent };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  return (
    <Stack gap={1.25} sx={{ mt: 2.5 }}>
      <Stack direction="row" gap={1}>
        <Box component="input" type="date" value={form.date} min={new Date().toISOString().slice(0, 10)} onChange={set("date")} aria-label="Preferred date" sx={field} />
        <Box component="input" type="time" value={form.time} onChange={set("time")} aria-label="Preferred time" sx={{ ...field, width: 130 }} />
      </Stack>
      <Box component="input" value={form.location} onChange={set("location")} placeholder="Address or area for the job" aria-label="Job location" sx={field} />
      <Box component="textarea" rows={2} value={form.note} onChange={set("note")} placeholder="Anything the provider should know? (optional)" sx={{ ...field, resize: "vertical" }} />
    </Stack>
  );
}
