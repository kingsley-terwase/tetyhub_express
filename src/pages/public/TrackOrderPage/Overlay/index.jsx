// @ts-nocheck
import { Box } from "@mui/material";
import { spacingTokens, radiusTokens } from "@/lib/theme";
import { fadeUp } from "../data";

function Overlay({ children, onClose, wide }) {
  return (
    <Box
      onClick={onClose}
      sx={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
        px: spacingTokens.md,
      }}
    >
      <Box
        onClick={(e) => e.stopPropagation()}
        sx={{
          backgroundColor: "#fff",
          borderRadius: radiusTokens.md,
          p: spacingTokens.lg,
          maxWidth: wide ? 440 : 380,
          width: "100%",
          animation: `${fadeUp} 0.25s ease-out both`,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

export default Overlay;
