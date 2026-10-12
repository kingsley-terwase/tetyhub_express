// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { fadeUp } from "../data";

function InlineNote({ children, bg, fg }) {
  return (
    <Box sx={{ mt: 1.6, backgroundColor: bg.secondary, borderRadius: radiusTokens.sm ?? 8, p: 1.6, animation: `${fadeUp} 0.3s ease-out both` }}>
      <Typography sx={{ fontSize: 12.5, color: fg.secondary, lineHeight: 1.6 }}>{children}</Typography>
    </Box>
  );
}

export default InlineNote;
