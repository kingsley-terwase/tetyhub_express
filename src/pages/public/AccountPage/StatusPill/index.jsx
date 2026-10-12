// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { STATUS_STYLES } from "../data";

function StatusPill({ status }) {
  const s = STATUS_STYLES[status] || STATUS_STYLES.Confirmed;
  return (
    <Box
      sx={{
        fontSize: 11,
        fontWeight: 700,
        color: s.color,
        backgroundColor: s.bg,
        borderRadius: radiusTokens.full ?? 999,
        px: 1.2,
        py: 0.35,
      }}
    >
      {status}
    </Box>
  );
}

export default StatusPill;
