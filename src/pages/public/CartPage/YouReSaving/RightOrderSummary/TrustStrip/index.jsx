// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { radiusTokens, spacingTokens } from "@/lib/theme";
import { ShieldCheckmark24Regular, LockClosed24Regular } from "@fluentui/react-icons";

export default function TrustStrip({ border, fg, main }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: spacingTokens.md,
        mb: spacingTokens.md,
      }}
    >
      <Stack gap={1.1}>
        {[
          [ShieldCheckmark24Regular, "Buyer protection on every order"],
          [LockClosed24Regular, "Encrypted, PCI-compliant checkout"],
        ].map(([Icon, label]) => (
          <Stack key={label} direction="row" gap={1} alignItems="center">
            <Box
              sx={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                backgroundColor: `${main.primary}16`,
                color: main.primary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Icon style={{ fontSize: 14 }} />
            </Box>
            <Typography sx={{ fontSize: 12, color: fg.secondary }}>{label}</Typography>
          </Stack>
        ))}
      </Stack>
      <Stack direction="row" gap={0.8} sx={{ mt: 1.6, flexWrap: "wrap" }}>
        {["Card", "Bank Transfer", "Verve", "USSD"].map((method) => (
          <Box
            key={method}
            sx={{
              fontSize: 11,
              fontWeight: 600,
              color: fg.secondary,
              border: `1px solid ${border.primary}`,
              borderRadius: radiusTokens.sm ?? 6,
              px: 1,
              py: 0.4,
            }}
          >
            {method}
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
