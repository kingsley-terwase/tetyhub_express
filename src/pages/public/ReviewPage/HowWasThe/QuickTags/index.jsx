// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { radiusTokens, spacingTokens } from "@/lib/theme";
import { fadeUp } from "../../data";

export default function QuickTags({ border, fg, main, rating, selectedTags, tagOptions, toggleTag }) {
  return (
    rating > 0 && (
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
          sx={{
            fontSize: 13.5,
            fontWeight: 700,
            color: fg.primary,
            mb: 1.6,
          }}
        >
          What stood out?{" "}
          <Typography
            component="span"
            sx={{ fontSize: 12, color: fg.tertiary, fontWeight: 400 }}
          >
            (optional)
          </Typography>
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {tagOptions.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <Box
                key={tag}
                onClick={() => toggleTag(tag)}
                sx={{
                  border: `1px solid ${active ? main.primary : border.primary}`,
                  backgroundColor: active
                    ? `${main.primary}12`
                    : "transparent",
                  color: active ? main.primary : fg.secondary,
                  borderRadius: radiusTokens.full ?? 999,
                  px: 1.6,
                  py: 0.7,
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                {tag}
              </Box>
            );
          })}
        </Stack>
      </Box>
    )
  );
}
