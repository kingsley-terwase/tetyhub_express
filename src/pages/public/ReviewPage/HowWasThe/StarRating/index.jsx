// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { radiusTokens, spacingTokens, palette } from "@/lib/theme";
import { fadeUp, RATING_LABELS } from "../../data";
import { Star24Filled, Star24Regular } from "@fluentui/react-icons";

export default function StarRating({ border, displayRating, fg, setHoverRating, setRating }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: spacingTokens.md,
        mb: spacingTokens.md,
        textAlign: "center",
        animation: `${fadeUp} 0.3s ease-out 0.05s both`,
      }}
    >
      <Typography
        sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary, mb: 2 }}
      >
        How was the job overall?
      </Typography>
      <Stack
        direction="row"
        justifyContent="center"
        gap={1}
        sx={{ mb: 1.2 }}
      >
        {[1, 2, 3, 4, 5].map((n) => {
          const filled = n <= displayRating;
          const StarIcon = filled ? Star24Filled : Star24Regular;
          return (
            <StarIcon
              key={n}
              onClick={() => setRating(n)}
              onMouseEnter={() => setHoverRating(n)}
              onMouseLeave={() => setHoverRating(0)}
              style={{
                fontSize: 34,
                color: filled ? palette.warning : border.primary,
                cursor: "pointer",
                transition: "transform 0.1s ease",
              }}
            />
          );
        })}
      </Stack>
      <Typography
        sx={{ fontSize: 12.5, color: fg.secondary, minHeight: 18 }}
      >
        {RATING_LABELS[displayRating] || "Tap a star to rate"}
      </Typography>
    </Box>
  );
}
