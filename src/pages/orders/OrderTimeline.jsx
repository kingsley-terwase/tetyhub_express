import { Box, Stack, Typography } from "@mui/material";
import { useColor } from "@/contexts/color";
import { formatDateTime } from "@/lib/format";
import { statusLabel, toneFor } from "@/lib/statusTone";
import { palette } from "@/lib/theme";
import { useTone } from "@/components/dashboard";

function Dot({ status, last }) {
  const { border } = useColor();
  const t = useTone(toneFor(status));
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Box sx={{ width: 12, height: 12, borderRadius: "50%", mt: 0.6, backgroundColor: t.primary, boxShadow: `0 0 0 4px ${t.secondary}` }} />
      {!last && <Box sx={{ flexGrow: 1, width: 2, mt: 0.5, backgroundColor: border.secondary }} />}
    </Box>
  );
}

/** Vertical status history. events: [{ status, note, created_at }] — newest first. */
export default function OrderTimeline({ events = [] }) {
  const { fg } = useColor();
  const list = [...events].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  if (!list.length) return <Typography sx={{ fontSize: 14, color: fg.tertiary }}>No updates yet.</Typography>;
  return (
    <Stack>
      {list.map((e, i) => (
        <Stack key={`${e.status}-${e.created_at}-${i}`} direction="row" gap={1.75} sx={{ pb: i === list.length - 1 ? 0 : 2.25 }}>
          <Dot status={e.status} last={i === list.length - 1} />
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 700, fontSize: 14.5, color: i === 0 ? palette.primary : fg.primary }}>{statusLabel(e.status)}</Typography>
            {e.note && <Typography sx={{ fontSize: 13.5, color: fg.secondary }}>{e.note}</Typography>}
            <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{formatDateTime(e.created_at)}</Typography>
          </Box>
        </Stack>
      ))}
    </Stack>
  );
}
