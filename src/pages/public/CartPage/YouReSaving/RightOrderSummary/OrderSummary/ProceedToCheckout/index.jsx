// @ts-nocheck
import { Box, CircularProgress } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { LockClosed24Regular, ArrowRight24Regular } from "@fluentui/react-icons";

export default function ProceedToCheckout({ goToCheckout, loading, main }) {
  return (
    <Box
      onClick={goToCheckout}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 0.9,
        backgroundColor: main.primary,
        color: "#fff",
        borderRadius: radiusTokens.md,
        py: 1.4,
        cursor: loading ? "default" : "pointer",
        opacity: loading ? 0.7 : 1,
        fontFamily: typefaces.primary,
        fontWeight: 700,
        fontSize: 14.5,
        transition: "transform 0.15s ease",
        "&:hover": loading ? {} : { transform: "translateY(-1px)" },
      }}
    >
      {loading ? (
        <CircularProgress size={16} sx={{ color: "#fff" }} />
      ) : (
        <LockClosed24Regular style={{ fontSize: 17 }} />
      )}
      Proceed to checkout
      {!loading && <ArrowRight24Regular style={{ fontSize: 17 }} />}
    </Box>
  );
}
