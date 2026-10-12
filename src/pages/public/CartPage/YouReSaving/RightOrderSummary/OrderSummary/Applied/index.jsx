// @ts-nocheck
import { Typography, Stack } from "@mui/material";
import { pop } from "../../../../data";
import { CheckmarkCircle24Filled } from "@fluentui/react-icons";

export default function Applied({ main, promo, promoError }) {
  return (
    <>
    {promoError && (
            <Typography sx={{ fontSize: 11.5, color: "#d64545", mb: 1.6 }}>
              {promoError}
            </Typography>
          )}
          {promo && (
            <Stack
              direction="row"
              alignItems="center"
              gap={0.6}
              sx={{ mb: 1.6, animation: `${pop} 0.25s ease-out both` }}
            >
              <CheckmarkCircle24Filled style={{ fontSize: 15, color: main.primary }} />
              <Typography sx={{ fontSize: 12, color: main.primary, fontWeight: 600 }}>
                "{promo.code}" applied — {Math.round(promo.rate * 100)}% off
              </Typography>
            </Stack>
          )}
    </>
  );
}
