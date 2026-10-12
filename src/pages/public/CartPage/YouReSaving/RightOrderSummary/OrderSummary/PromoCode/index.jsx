// @ts-nocheck
import { Stack, InputBase, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { Tag24Regular } from "@fluentui/react-icons";

export default function PromoCode({ applyPromo, border, fg, main, promoError, promoInput, setPromoInput }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      gap={1}
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.sm ?? 8,
        px: 1.4,
        py: 0.9,
        mb: promoError ? 0.6 : 1.6,
      }}
    >
      <Tag24Regular style={{ fontSize: 16, color: fg.secondary }} />
      <InputBase
        value={promoInput}
        onChange={(e) => setPromoInput(e.target.value)}
        placeholder="Promo code"
        sx={{ fontSize: 12.5, flexGrow: 1, color: fg.primary }}
        onKeyDown={(e) => e.key === "Enter" && applyPromo()}
      />
      <Typography
        onClick={applyPromo}
        sx={{
          fontSize: 12.5,
          fontWeight: 700,
          color: main.primary,
          cursor: "pointer",
          flexShrink: 0,
        }}
      >
        Apply
      </Typography>
    </Stack>
  );
}
