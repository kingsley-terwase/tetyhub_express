// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { Home24Regular, ArrowRight24Regular } from "@fluentui/react-icons";

export default function ContinueBrowsing({ main, navigate }) {
  return (
    <Box
      onClick={() => navigate("/categories")}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 0.9,
        backgroundColor: main.primary,
        color: "#fff",
        borderRadius: radiusTokens.md,
        py: 1.3,
        cursor: "pointer",
        fontFamily: typefaces.primary,
        fontWeight: 700,
        fontSize: 14,
        transition: "transform 0.15s ease",
        "&:hover": { transform: "translateY(-1px)" },
      }}
    >
      <Home24Regular style={{ fontSize: 17 }} />
      Continue browsing
      <ArrowRight24Regular style={{ fontSize: 17 }} />
    </Box>
  );
}
