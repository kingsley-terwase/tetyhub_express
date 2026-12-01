import { Box, Stack, Typography } from "@mui/material";
import { useColor } from "@/contexts/color";
import { timeAgo } from "@/lib/format";
import { palette } from "@/lib/theme";
import { alpha } from "@/config/brand";
import { iconFor } from "./notificationLib";

/** Rows used by the bell popover, the notifications page and the account inbox. */
export default function NotificationList({ items = [], onSelect, dense = false }) {
  const { fg, bg, border } = useColor();
  return (
    <Stack>
      {items.map((n, i) => {
        const Icon = iconFor(n.type);
        return (
          <Stack key={n.id} direction="row" gap={1.5} onClick={() => onSelect?.(n)} sx={{ px: dense ? 2 : 2.5, py: dense ? 1.5 : 2, cursor: onSelect ? "pointer" : "default", borderTop: i ? `1px solid ${border.secondary}` : "none", backgroundColor: n.unread ? alpha(palette.primary, 0.05) : "transparent", "&:hover": { backgroundColor: bg.secondary } }}>
            <Box sx={{ width: 36, height: 36, flexShrink: 0, borderRadius: "50%", display: "grid", placeItems: "center", color: n.unread ? palette.primary : fg.tertiary, backgroundColor: bg.secondary }}><Icon fontSize={18} /></Box>
            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
              <Stack direction="row" justifyContent="space-between" gap={1}>
                <Typography sx={{ fontSize: 14, fontWeight: n.unread ? 700 : 600, color: fg.primary }}>{n.title}</Typography>
                <Typography sx={{ fontSize: 12, color: fg.tertiary, whiteSpace: "nowrap" }}>{timeAgo(n.created_at)}</Typography>
              </Stack>
              <Typography sx={{ fontSize: 13.5, color: fg.secondary, lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: dense ? 2 : 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{n.message}</Typography>
            </Box>
            {n.unread && <Box sx={{ width: 8, height: 8, mt: 0.9, flexShrink: 0, borderRadius: "50%", backgroundColor: palette.primary }} />}
          </Stack>
        );
      })}
    </Stack>
  );
}
