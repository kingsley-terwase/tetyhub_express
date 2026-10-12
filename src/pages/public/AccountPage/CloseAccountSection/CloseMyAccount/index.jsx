// @ts-nocheck
import { Box } from "@mui/material";
import { palette, radiusTokens } from "@/lib/theme";

export default function CloseMyAccount({ border, confirmed, setShowModal }) {
  return (
    <Box
      onClick={() => confirmed && setShowModal(true)}
      sx={{
        display: "inline-block",
        backgroundColor: confirmed ? palette.danger : border.primary,
        color: "#fff",
        borderRadius: radiusTokens.sm ?? 8,
        px: 2.4,
        py: 1.1,
        fontSize: 13,
        fontWeight: 700,
        cursor: confirmed ? "pointer" : "not-allowed",
      }}
    >
      Close my account
    </Box>
  );
}
