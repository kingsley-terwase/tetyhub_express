import { useColor } from "@/contexts/color";
import { Stack, Box, Typography } from "@mui/material";
import { radius, palette, typefaces } from "@/lib/theme";

/* ───────────────────────────── EmptyState ───────────────────────────── */

function EmptyState({ icon: Icon, title, body, action }) {
  const { fg, bg } = useColor();
  return (
    <Stack alignItems="center" textAlign="center" sx={{ py: 6, px: 3 }}>
      {Icon && (
        <Box sx={{ width: 56, height: 56, borderRadius: radius[6], display: "grid", placeItems: "center", color: palette.primary, backgroundColor: bg.secondary, mb: 2 }}>
          <Icon style={{ fontSize: 28 }} />
        </Box>
      )}
      <Typography sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 17, color: fg.primary }}>{title}</Typography>
      {body && <Typography sx={{ mt: 0.75, fontSize: 14, color: fg.secondary, maxWidth: 380, lineHeight: 1.6 }}>{body}</Typography>}
      {action && <Box sx={{ mt: 2.5 }}>{action}</Box>}
    </Stack>
  );
}

export default EmptyState;
