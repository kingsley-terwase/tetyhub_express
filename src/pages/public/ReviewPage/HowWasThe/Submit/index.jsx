// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { money } from "../../lib";

export default function Submit({ border, canSubmit, handleSubmit, main, tipAmount }) {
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
        transition: "transform 0.15s ease",
        "&:hover": canSubmit
          ? { transform: "translateY(-1px)" }
          : undefined,
      }}
    >
      Submit review{tipAmount > 0 ? ` & send ${money(tipAmount)} tip` : ""}
    </Box>
  );
}
