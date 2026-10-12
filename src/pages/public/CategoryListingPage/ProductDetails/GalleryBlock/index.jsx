// @ts-nocheck
import { Box, Stack } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

export default function GalleryBlock({ PRODUCT, activeImage, border, main, setActiveImage }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column-reverse", md: "row" },
        gap: 1.5,
      }}
    >
      <Stack
        direction={{ xs: "row", md: "column" }}
        gap={1}
        sx={{
          overflowX: { xs: "auto", md: "visible" },
          flexWrap: "nowrap",
          pb: { xs: 0.5, md: 0 },
        }}
      >
        {PRODUCT.images.map((img, i) => (
          <Box
            key={img + i}
            onClick={() => setActiveImage(i)}
            sx={{
              width: { xs: 36, md: 68 },
              height: { xs: 36, md: 68 },
              borderRadius: radiusTokens.sm,
              overflow: "hidden",
              cursor: "pointer",
              border: `2px solid ${i === activeImage ? main.primary : border.primary}`,
              backgroundColor: "#fff",
              flexShrink: 0,
            }}
          >
            <Box
              component="img"
              src={img}
              sx={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </Box>
        ))}
      </Stack>
    
      <Box
        sx={{
          flexGrow: 1,
          borderRadius: radiusTokens.md,
          border: `1px solid ${border.primary}`,
          overflow: "hidden",
          backgroundColor: "#fff",
        }}
      >
        <Box
          component="img"
          src={PRODUCT.images[activeImage]}
          alt={PRODUCT.name}
          sx={{
            width: "100%",
            height: { xs: 280, sm: 340, md: 480 },
            objectFit: "contain",
            display: "block",
          }}
        />
      </Box>
    </Box>
  );
}
