// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { radiusTokens, spacingTokens, typefaces } from "@/lib/theme";
import { fadeUp } from "../../../data";
import { money } from "../../../lib";

export default function OrderRecap({ border, fg, itemCount, items, total }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: spacingTokens.md,
        animation: `${fadeUp} 0.4s ease-out 0.05s both`,
      }}
    >
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 15,
          fontWeight: 800,
          color: fg.primary,
          mb: 1.8,
        }}
      >
        Order recap
      </Typography>
      <Stack gap={1.2} sx={{ mb: 1.8 }}>
        {items.map((it) => (
          <Stack
            key={it.id}
            direction="row"
            justifyContent="space-between"
            gap={1}
          >
            <Stack sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: fg.primary,
                  lineHeight: 1.35,
                }}
              >
                {it.title}
              </Typography>
              <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
                {it.sellerName} · Qty {it.qty}
              </Typography>
            </Stack>
            <Typography
              sx={{
                fontSize: 12.5,
                fontWeight: 700,
                color: fg.primary,
                flexShrink: 0,
              }}
            >
              {money(it.price * it.qty)}
            </Typography>
          </Stack>
        ))}
      </Stack>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ pt: 1.6, borderTop: `1px solid ${border.primary}` }}
      >
        <Typography
          sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}
        >
          Total paid ({itemCount} item{itemCount === 1 ? "" : "s"})
        </Typography>
        <Typography
          sx={{ fontSize: 17, fontWeight: 800, color: fg.primary }}
        >
          {money(total)}
        </Typography>
      </Stack>
    </Box>
  );
}
