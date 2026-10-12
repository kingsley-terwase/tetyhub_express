// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens, palette } from "@/lib/theme";

export default function CancelThisBooking({ border, cancelled, setShowCancel, stageIndex }) {
  return (
    !cancelled && stageIndex < 3 && (
      <Box
        onClick={() => setShowCancel(true)}
        sx={{
          textAlign: "center",
          border: `1px solid ${border.primary}`,
          borderRadius: radiusTokens.md,
          py: 1.3,
          fontSize: 13,
          fontWeight: 700,
          color: palette.danger,
          cursor: "pointer",
        }}
      >
        Cancel this booking
      </Box>
    )
  );
}
