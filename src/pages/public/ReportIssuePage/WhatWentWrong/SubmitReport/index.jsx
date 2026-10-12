// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";

export default function SubmitReport({ border, canSubmit, handleSubmit, main }) {
  return (
    <Box
      onClick={handleSubmit}
      sx={{
        textAlign: "center",
        backgroundColor: canSubmit ? main.primary : border.primary,
        color: "#fff",
        borderRadius: radiusTokens.md,
        py: 1.4,
        fontFamily: typefaces.primary,
        fontWeight: 700,
        fontSize: 14.5,
        cursor: canSubmit ? "pointer" : "not-allowed",
      }}
    >
      Submit report
    </Box>
  );
}
