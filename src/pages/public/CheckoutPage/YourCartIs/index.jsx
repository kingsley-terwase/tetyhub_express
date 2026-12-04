// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { typefaces, radiusTokens } from "@/lib/theme";

export default function YourCartIs({ bg, fg, main, navigate }) {
  return (
    <Box sx={{ backgroundColor: bg.primary, minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", px: 2 }}>
      <Stack alignItems="center" textAlign="center" gap={1.5} sx={{ maxWidth: 380 }}>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 22, color: fg.primary }}>
          Your cart is empty
        </Typography>
        <Typography sx={{ fontSize: 14, color: fg.secondary, lineHeight: 1.6 }}>
          Add something to your cart before checking out.
        </Typography>
        <Box
          onClick={() => navigate("/categories")}
          sx={{ mt: 1, backgroundColor: main.primary, color: "#fff", borderRadius: radiusTokens.md, px: 3, py: 1.2, cursor: "pointer", fontFamily: typefaces.primary, fontWeight: 700, fontSize: 14 }}
        >
          Browse products
        </Box>
      </Stack>
    </Box>
  );
}
