// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { radiusTokens, spacingTokens } from "@/lib/theme";
import { fadeUp, CATEGORIES } from "../../data";

export default function Category({ border, category, fg, main, setCategory }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: spacingTokens.md,
        mb: spacingTokens.md,
        animation: `${fadeUp} 0.3s ease-out both`,
      }}
    >
      <Typography
        sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary, mb: 1.6 }}
      >
        What went wrong?
      </Typography>
      <Stack gap={1}>
        {CATEGORIES.map((c) => {
          const active = category === c.key;
          return (
            <Stack
              key={c.key}
              direction="row"
              alignItems="center"
              gap={1.2}
              onClick={() => setCategory(c.key)}
              sx={{
                border: `1px solid ${active ? main.primary : border.primary}`,
                backgroundColor: active
                  ? `${main.primary}0a`
                  : "transparent",
                borderRadius: radiusTokens.sm ?? 8,
                px: 1.6,
                py: 1.1,
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              <Box
                sx={{
                  width: 17,
                  height: 17,
                  borderRadius: "50%",
                  border: `2px solid ${active ? main.primary : border.primary}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {active && (
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      backgroundColor: main.primary,
                    }}
                  />
                )}
              </Box>
              <Stack>
                <Typography
                  sx={{
                    fontSize: 13.5,
                    fontWeight: 700,
                    color: fg.primary,
                  }}
                >
                  {c.label}
                </Typography>
                <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
                  {c.hint}
                </Typography>
              </Stack>
            </Stack>
          );
        })}
      </Stack>
    </Box>
  );
}
