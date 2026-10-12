// @ts-nocheck
import { Box, Typography, Stack, InputBase } from "@mui/material";
import { radiusTokens, spacingTokens } from "@/lib/theme";
import { fadeUp } from "../../data";
import { money } from "../../lib";

export default function Tip({ border, customTip, fg, main, provider, rating, setCustomTip, setTip, tip }) {
  return (
    rating >= 4 && (
      <Box
        sx={{
          border: `1px solid ${border.primary}`,
          borderRadius: radiusTokens.md,
          p: spacingTokens.md,
          mb: spacingTokens.md,
          animation: `${fadeUp} 0.3s ease-out 0.1s both`,
        }}
      >
        <Typography
          sx={{
            fontSize: 13.5,
            fontWeight: 700,
            color: fg.primary,
            mb: 0.4,
          }}
        >
          Add a tip for {provider.name}?
        </Typography>
        <Typography sx={{ fontSize: 12, color: fg.tertiary, mb: 1.6 }}>
          100% goes directly to your provider.
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {[500, 1000, 2000].map((amt) => (
            <Box
              key={amt}
              onClick={() => setTip(tip === amt ? null : amt)}
              sx={{
                border: `1px solid ${tip === amt ? main.primary : border.primary}`,
                backgroundColor:
                  tip === amt ? `${main.primary}12` : "transparent",
                color: tip === amt ? main.primary : fg.primary,
                borderRadius: radiusTokens.sm ?? 8,
                px: 1.8,
                py: 0.9,
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {money(amt)}
            </Box>
          ))}
          <Box
            onClick={() => setTip(tip === "custom" ? null : "custom")}
            sx={{
              border: `1px solid ${tip === "custom" ? main.primary : border.primary}`,
              backgroundColor:
                tip === "custom" ? `${main.primary}12` : "transparent",
              color: tip === "custom" ? main.primary : fg.primary,
              borderRadius: radiusTokens.sm ?? 8,
              px: 1.8,
              py: 0.9,
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Custom
          </Box>
        </Stack>
        {tip === "custom" && (
          <Box
            sx={{
              mt: 1.4,
              border: `1px solid ${border.primary}`,
              borderRadius: radiusTokens.sm ?? 8,
              px: 1.4,
              py: 0.9,
              maxWidth: 180,
            }}
          >
            <InputBase
              value={customTip}
              onChange={(e) =>
                setCustomTip(e.target.value.replace(/[^\d]/g, ""))
              }
              placeholder="₦ amount"
              sx={{ fontSize: 13, width: "100%", color: fg.primary }}
            />
          </Box>
        )}
      </Box>
    )
  );
}
