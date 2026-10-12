// @ts-nocheck
import { Box, Typography, InputBase } from "@mui/material";
import { radiusTokens, spacingTokens } from "@/lib/theme";
import { fadeUp } from "../../data";

export default function WrittenReview({ border, fg, provider, rating, review, setReview }) {
  return (
    rating > 0 && (
      <Box
        sx={{
          border: `1px solid ${border.primary}`,
          borderRadius: radiusTokens.md,
          p: spacingTokens.md,
          mb: spacingTokens.md,
          animation: `${fadeUp} 0.3s ease-out 0.05s both`,
        }}
      >
        <Typography
          sx={{
            fontSize: 13.5,
            fontWeight: 700,
            color: fg.primary,
            mb: 1.2,
          }}
        >
          Tell us more{" "}
          <Typography
            component="span"
            sx={{ fontSize: 12, color: fg.tertiary, fontWeight: 400 }}
          >
            (optional)
          </Typography>
        </Typography>
        <Box
          sx={{
            border: `1px solid ${border.primary}`,
            borderRadius: radiusTokens.sm ?? 8,
            px: 1.6,
            py: 1.2,
          }}
        >
          <InputBase
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder={`Share details about the ${provider.name} experience — what went well, what could improve...`}
            multiline
            minRows={3}
            sx={{ fontSize: 13, width: "100%", color: fg.primary }}
          />
        </Box>
      </Box>
    )
  );
}
