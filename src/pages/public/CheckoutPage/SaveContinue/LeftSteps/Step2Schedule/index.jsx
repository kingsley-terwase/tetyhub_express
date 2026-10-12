// @ts-nocheck
import StepShell from "../../../StepShell";
import { Stack, Typography, Box, InputBase } from "@mui/material";
import Field from "../../../Field";
import { Calendar24Regular, Clock24Regular } from "@fluentui/react-icons";
import { radiusTokens, typefaces } from "@/lib/theme";

export default function Step2Schedule({ border, contactSaved, editingSchedule, fg, main, saveSchedule, schedule, scheduleComplete, scheduleSaved, setEditingSchedule, setSchedule }) {
  return (
    <StepShell
      number={2}
      title="Booking schedule"
      complete={scheduleSaved}
      editing={editingSchedule}
      onChangeClick={() => setEditingSchedule(true)}
      disabled={!contactSaved}
      border={border}
      fg={fg}
      main={main}
    >
      {!editingSchedule && scheduleSaved ? (
        <Stack gap={0.3} sx={{ pl: { xs: 0, sm: 4.4 } }}>
          <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}>
            {schedule.date} · {schedule.time}
          </Typography>
          {schedule.notes && <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>Note: {schedule.notes}</Typography>}
        </Stack>
      ) : contactSaved ? (
        <Box sx={{ pl: { xs: 0, sm: 4.4 } }}>
          <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ minWidth: 0 }}>
            <Field label="Preferred date" value={schedule.date} onChange={(v) => setSchedule({ ...schedule, date: v })} placeholder="e.g. 4 Aug 2026" icon={Calendar24Regular} {...{ border, fg }} />
            <Field label="Preferred time" value={schedule.time} onChange={(v) => setSchedule({ ...schedule, time: v })} placeholder="e.g. 10:00 AM" icon={Clock24Regular} {...{ border, fg }} />
          </Stack>
          <Box sx={{ mt: 1.4 }}>
            <Typography sx={{ fontSize: 12, fontWeight: 600, color: fg.secondary, mb: 0.6 }}>Notes for the provider (optional)</Typography>
            <Box sx={{ border: `1px solid ${border.primary}`, borderRadius: radiusTokens.sm ?? 8, px: 1.4, py: 1 }}>
              <InputBase
                value={schedule.notes}
                onChange={(e) => setSchedule({ ...schedule, notes: e.target.value })}
                placeholder="Gate code, parking instructions, or anything they should know..."
                multiline
                minRows={2}
                sx={{ fontSize: 13, width: "100%", color: fg.primary }}
              />
            </Box>
          </Box>
          <Box
            onClick={saveSchedule}
            sx={{ display: { xs: "flex", sm: "inline-flex" }, alignItems: "center", justifyContent: "center", width: { xs: "100%", sm: "auto" }, mt: 1.8, backgroundColor: scheduleComplete ? main.primary : border.primary, color: "#fff", borderRadius: radiusTokens.sm ?? 8, px: 2.4, py: 1, minHeight: 44, fontSize: 13, fontWeight: 700, fontFamily: typefaces.primary, cursor: scheduleComplete ? "pointer" : "not-allowed" }}
          >
            Save & continue
          </Box>
        </Box>
      ) : (
        <Typography sx={{ fontSize: 12.5, color: fg.tertiary, pl: { xs: 0, sm: 4.4 } }}>
          Add your delivery address first.
        </Typography>
      )}
    </StepShell>
  );
}
