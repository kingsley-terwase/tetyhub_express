// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

export default function FreeShippingPart1({ bg, it }) {
  return (
    <Box
      sx={{
        width: { xs: "100%", sm: 88 },
        height: { xs: 140, sm: 88 },
        borderRadius: radiusTokens.sm ?? 8,
        overflow: "hidden",
        flexShrink: 0,
        backgroundColor: bg.secondary,
      }}
    >
      {it.image && (
        <Box
          component="img"
          src={it.image}
          alt={it.title}
          sx={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      )}
    </Box>
  );
}
