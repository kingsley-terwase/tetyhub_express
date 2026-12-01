import { Box, Stack, Typography } from "@mui/material";
import { Pill } from "@/components/dashboard";
import { Bone } from "@/components/skeletons";
import { useColor } from "@/contexts/color";
import { radius, typefaces } from "@/lib/theme";
import { STATUS_TONE } from "./data";

/** The signed-in customer's tickets. */
export default function TicketList({ tickets, loading, onOpen, onNew }) {
  const { bg, fg, border } = useColor();
  if (loading) return <Stack gap={1.5}>{[0, 1, 2].map((i) => <Bone key={i} h={78} r={radius[6]} />)}</Stack>;
  if (!tickets.length) {
    return (
      <Stack alignItems="center" sx={{ py: 8, textAlign: "center" }}>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 20, color: fg.primary }}>No tickets yet</Typography>
        <Typography sx={{ mt: 0.5, color: fg.secondary }}>When you contact support, your conversations show up here.</Typography>
        <Box component="button" type="button" onClick={onNew} sx={{ mt: 2, px: 3, py: 1.1, cursor: "pointer", border: 0, borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, color: "#fff", backgroundColor: "var(--th-primary)" }}>Open a ticket</Box>
      </Stack>
    );
  }
  return (
    <Stack gap={1.25}>
      {tickets.map((t) => (
        <Stack key={t.id} direction="row" alignItems="center" justifyContent="space-between" gap={2} onClick={() => onOpen(t)} className="th-lift"
          sx={{ p: 2.25, cursor: "pointer", borderRadius: radius[6], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}` }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography noWrap sx={{ fontFamily: typefaces.display, fontWeight: 800, color: fg.primary }}>{t.subject}</Typography>
            <Typography sx={{ fontSize: 13, color: fg.tertiary, textTransform: "capitalize" }}>{t.category} · {t.updatedAt ? new Date(t.updatedAt).toLocaleDateString("en-GB") : ""}</Typography>
          </Box>
          <Pill tone={STATUS_TONE[t.status] ?? "neutral"} dot sx={{ textTransform: "capitalize" }}>{t.status.replace("_", " ")}</Pill>
        </Stack>
      ))}
    </Stack>
  );
}
