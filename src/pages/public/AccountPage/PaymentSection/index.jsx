// @ts-nocheck
import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { Delete24Regular, Add24Regular } from "@fluentui/react-icons";
import SectionHeader from "../SectionHeader";
import SectionCard from "../SectionCard";

function PaymentSection({ bg, fg, border, main }) {
  const [cards] = useState([
    { last4: "4242", brand: "Visa", expiry: "09/28", isDefault: true },
    { last4: "9981", brand: "Mastercard", expiry: "02/27", isDefault: false },
  ]);

  return (
    <Box>
      <SectionHeader
        title="Payment Settings"
        subtitle="Manage saved cards and default payment method."
        fg={fg}
      />
      <Stack gap={1.2} sx={{ mb: 1.6 }}>
        {cards.map((c) => (
          <SectionCard key={c.last4} border={border} bg={bg}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Stack direction="row" alignItems="center" gap={1.4}>
                <Box
                  sx={{
                    width: 42,
                    height: 30,
                    borderRadius: radiusTokens.sm ?? 6,
                    border: `1px solid ${border.primary}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    fontWeight: 700,
                    color: fg.secondary,
                    flexShrink: 0,
                  }}
                >
                  {c.brand}
                </Box>
                <Stack>
                  <Typography
                    sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}
                  >
                    •••• {c.last4}
                  </Typography>
                  <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
                    Expires {c.expiry}
                  </Typography>
                </Stack>
                {c.isDefault && (
                  <Box
                    sx={{
                      fontSize: 10.5,
                      fontWeight: 700,
                      color: main.primary,
                      backgroundColor: `${main.primary}14`,
                      borderRadius: radiusTokens.full ?? 999,
                      px: 1,
                      py: 0.3,
                    }}
                  >
                    Default
                  </Box>
                )}
              </Stack>
              <Delete24Regular
                style={{ fontSize: 17, color: fg.tertiary, cursor: "pointer" }}
              />
            </Stack>
          </SectionCard>
        ))}
      </Stack>
      <Stack
        direction="row"
        alignItems="center"
        gap={0.6}
        sx={{ cursor: "pointer", width: "fit-content" }}
      >
        <Add24Regular style={{ fontSize: 16, color: main.primary }} />
        <Typography sx={{ fontSize: 13, fontWeight: 700, color: main.primary }}>
          Add new card
        </Typography>
      </Stack>
    </Box>
  );
}

export default PaymentSection;
