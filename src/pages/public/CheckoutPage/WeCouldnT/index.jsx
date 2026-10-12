// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { typefaces, radiusTokens } from "@/lib/theme";

export default function WeCouldnT({ bg, fetchCart, fetchCheckoutPreview, fg, loadError, main, setHasLoaded, setLoadError }) {
  return (
    <Box sx={{ backgroundColor: bg.primary, minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", px: 2 }}>
      <Stack alignItems="center" textAlign="center" gap={1.5} sx={{ maxWidth: 380 }}>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 20, color: fg.primary }}>
          We couldn't load your order details
        </Typography>
        <Typography sx={{ fontSize: 14, color: fg.secondary, lineHeight: 1.6 }}>{loadError}</Typography>
        <Box
          onClick={async () => {
            setHasLoaded(false);
            let res = await fetchCheckoutPreview({ silent: true });
            if (!res?.success) res = await fetchCart({ silent: true });
            if (!res?.success) setLoadError(res?.message || "We couldn't load your order details.");
            else setLoadError("");
            setHasLoaded(true);
          }}
          sx={{ mt: 1, backgroundColor: main.primary, color: "#fff", borderRadius: radiusTokens.md, px: 3, py: 1.2, cursor: "pointer", fontFamily: typefaces.primary, fontWeight: 700, fontSize: 14 }}
        >
          Try again
        </Box>
      </Stack>
    </Box>
  );
}
