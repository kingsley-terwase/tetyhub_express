// @ts-nocheck
import { Stack, IconButton, Typography } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { Subtract16Regular, Add16Regular } from "@fluentui/react-icons";

export default function BuyEssentialsBlockPart6({ PRODUCT, border, qty, setQty }) {
  return (
    <Stack direction="row" alignItems="center" gap={2} sx={{ mt: 1 }}>
      <Stack
        direction="row"
        alignItems="center"
        sx={{
          border: `1px solid ${border.primary}`,
          borderRadius: radiusTokens.sm,
        }}
      >
        <IconButton
          size="small"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
        >
          <Subtract16Regular style={{ fontSize: 14 }} />
        </IconButton>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 13,
            fontWeight: 600,
            width: 26,
            textAlign: "center",
          }}
        >
          {qty}
        </Typography>
        <IconButton
          size="small"
          onClick={() =>
            setQty((q) =>
              PRODUCT.trackInventory
                ? Math.min(PRODUCT.stockCount, q + 1)
                : q + 1,
            )
          }
        >
          <Add16Regular style={{ fontSize: 14 }} />
        </IconButton>
      </Stack>
    </Stack>
  );
}
