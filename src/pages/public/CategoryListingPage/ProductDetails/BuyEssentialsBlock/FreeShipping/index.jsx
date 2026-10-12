// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { Flash20Filled } from "@fluentui/react-icons";
import { typefaces } from "@/lib/theme";

export default function FreeShipping({ PRODUCT, main }) {
  return (
    PRODUCT.freeShipping && (
      <Stack direction="row" alignItems="center" gap={0.6}>
        <Flash20Filled style={{ fontSize: 14, color: main.primary }} />
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 12,
            fontWeight: 700,
            color: main.primary,
          }}
        >
          FREE SHIPPING
        </Typography>
      </Stack>
    )
  );
}
