// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { spacingTokens, typefaces } from "@/lib/theme";

export default function ProductDetailPagePart1({ PRODUCT, border, fg, navigate }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      gap={0.6}
      sx={{
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        py: 1.5,
        borderBottom: `1px solid ${border.primary}`,
        flexWrap: "wrap",
      }}
    >
      {["Home", PRODUCT.category, PRODUCT.name].map((crumb, i, arr) => (
        <Stack key={crumb + i} direction="row" alignItems="center" gap={0.6}>
          <Typography
            onClick={() => i === 0 && navigate("/")}
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 12.5,
              color: i === arr.length - 1 ? fg.primary : fg.tertiary,
              fontWeight: i === arr.length - 1 ? 600 : 400,
              cursor: i < arr.length - 1 ? "pointer" : "default",
              maxWidth:
                i === arr.length - 1 ? { xs: 160, sm: 240, md: 320 } : "none",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {crumb}
          </Typography>
          {i < arr.length - 1 && (
            <Typography sx={{ fontSize: 12, color: fg.tertiary }}>
              ›
            </Typography>
          )}
        </Stack>
      ))}
    </Stack>
  );
}
