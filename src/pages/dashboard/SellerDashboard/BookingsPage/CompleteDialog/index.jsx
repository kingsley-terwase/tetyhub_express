import { useVendorAction } from "@/Hooks/vendor";
import { useState } from "react";
import { useColor } from "@/contexts/color";
import { vendorApi } from "@/services/vendorApi";
import { Dialog, Box, Typography, FormControlLabel, Checkbox, Stack } from "@mui/material";
import { typefaces, radius, palette } from "@/lib/theme";
import { rules } from "@/config/platform";
import { alpha } from "@/config/brand";
import { Attach24Regular } from "@fluentui/react-icons";
import { FieldInput, ActionButton } from "@/components/dashboard";

function CompleteDialog({ booking, onClose, onDone }) {
  const { run, busy } = useVendorAction();
  const [files, setFiles] = useState([]);
  const [note, setNote] = useState("");
  const [agree, setAgree] = useState(false);
  const { fg } = useColor();

  const submit = async () => {
    const res = await run(() => vendorApi.markBookingComplete(booking.id, { note, files: files.map((f) => f.name) }), "Marked as complete — waiting for the buyer to confirm");
    if (res) onDone(booking.id);
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <Box sx={{ p: 3 }}>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 21, letterSpacing: "-0.02em" }}>Finish {booking.ref}</Typography>
        <Typography sx={{ mt: 0.75, mb: 2.5, fontSize: 14, color: fg.secondary, lineHeight: 1.6 }}>
          Add proof of the finished work. The buyer then has {rules.disputeWindowHours} hours to confirm or raise an issue — otherwise payment auto-releases.
        </Typography>

        <Box component="label" sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 2, mb: 2, cursor: "pointer", borderRadius: radius[6], border: `1.5px dashed ${palette.primary}`, backgroundColor: alpha(palette.primary, 0.05), color: palette.primary, fontWeight: 600, fontSize: 14 }}>
          <Attach24Regular style={{ fontSize: 22 }} />
          {files.length ? `${files.length} photo${files.length > 1 ? "s" : ""} selected` : "Upload photos of the finished work"}
          <input hidden type="file" accept="image/*" multiple onChange={(e) => setFiles(Array.from(e.target.files ?? []))} />
        </Box>

        <FieldInput label="Note to the buyer (optional)" multiline rows={3} value={note} onChange={setNote} placeholder="Anything they should know about the finished job" />

        <FormControlLabel
          sx={{ mt: 1.5, alignItems: "flex-start" }}
          control={<Checkbox checked={agree} onChange={(e) => setAgree(e.target.checked)} sx={{ pt: 0.5, color: palette.primary, "&.Mui-checked": { color: palette.primary } }} />}
          label={<Typography sx={{ fontSize: 13.5, color: fg.secondary, lineHeight: 1.55 }}>I confirm the work in this package is complete and matches what the buyer paid for.</Typography>}
        />

        <Stack direction="row" justifyContent="flex-end" gap={1.25} sx={{ mt: 3 }}>
          <ActionButton variant="outline" onClick={onClose}>Cancel</ActionButton>
          <ActionButton disabled={!agree || busy} onClick={submit}>{busy ? "Saving…" : "Mark complete"}</ActionButton>
        </Stack>
      </Box>
    </Dialog>
  );
}

export default CompleteDialog;
