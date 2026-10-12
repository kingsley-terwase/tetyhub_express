// @ts-nocheck
import { Typography, Stack, Box } from "@mui/material";
import { typefaces, radiusTokens } from "@/lib/theme";

export default function Option({ PRODUCT, border, fg, handleSelectSize, main, selectedSize }) {
  return (
    PRODUCT.sizes?.length > 0 && (
      <>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 12,
            fontWeight: 700,
            color: fg.secondary,
            mb: 0.4,
          }}
        >
          OPTION — {selectedSize}
        </Typography>
        <Stack direction="row" gap={0.8} flexWrap="wrap">
          {PRODUCT.sizes.map((s, i) => (
            <Box
              key={s + i}
              onClick={() => handleSelectSize(s, i)}
              sx={{
                px: 1.4,
                py: 0.7,
                borderRadius: radiusTokens.sm,
                border: `1.5px solid ${s === selectedSize ? main.primary : border.primary}`,
                backgroundColor:
                  s === selectedSize ? `${main.primary}10` : "transparent",
                cursor: "pointer",
                fontFamily: typefaces.primary,
                fontSize: 12.5,
                fontWeight: 600,
                color: s === selectedSize ? main.primary : fg.secondary,
                transition: "all 0.15s ease",
              }}
            >
              {s}
            </Box>
          ))}
        </Stack>
      </>
    )
  );
}
