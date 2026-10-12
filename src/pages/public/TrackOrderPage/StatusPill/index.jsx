// @ts-nocheck
import { Box } from "@mui/material";
import { palette, radiusTokens } from "@/lib/theme";
import { alpha } from "@/config/brand";

function StatusPill({ label, tone, main, fg }) {
  const isError = tone === "error";
  return (
    <Box
      sx={{
        fontSize: 11.5,
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "0.04em",
        color: isError ? palette.danger : main.primary,
        backgroundColor: isError ? alpha(palette.danger, 0.1) : `${main.primary}14`,
        border: `1px solid ${isError ? alpha(palette.danger, 0.3) : `${main.primary}33`}`,
        borderRadius: radiusTokens.full ?? 999,
        px: 1.3,
        py: 0.4,
      }}
    >
      {label}
    </Box>
  );
}

export default StatusPill;
