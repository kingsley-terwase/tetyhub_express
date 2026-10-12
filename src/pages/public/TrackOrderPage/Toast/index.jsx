// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { slideUp } from "../data";

export default function Toast({ bg, fg, toast }) {
  return (
    toast && (
      <Box
        sx={{
          position: "fixed",
          bottom: 24,
          left: "50%",
          zIndex: 60,
          backgroundColor: fg.primary,
          color: bg.primary,
          borderRadius: radiusTokens.sm ?? 8,
          px: 2.2,
          py: 1.2,
          fontSize: 13,
          fontWeight: 600,
          boxShadow: "0 12px 28px rgba(0,0,0,0.25)",
          animation: `${slideUp} 0.25s ease-out both`,
        }}
      >
        {toast}
      </Box>
    )
  );
}
