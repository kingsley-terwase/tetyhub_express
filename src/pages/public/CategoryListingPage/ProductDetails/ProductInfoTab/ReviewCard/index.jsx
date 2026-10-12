// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import StarRow from "../../Starrow";
import { typefaces } from "@/lib/theme";
import { CheckmarkCircle24Filled } from "@fluentui/react-icons";

function ReviewCard({ review, fg, border, main }) {
  return (
    <Box
      sx={{
        py: { xs: 1.4, sm: 1.8 },
        borderBottom: `1px solid ${border.primary}`,
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        rowGap={0.4}
        sx={{ mb: 0.6 }}
      >
        <Stack
          direction="row"
          alignItems="center"
          gap={0.8}
          flexWrap="wrap"
          rowGap={0.4}
        >
          <StarRow rating={review.rating} size={13} />
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: { xs: 12.5, sm: 13 },
              fontWeight: 700,
              color: fg.primary,
            }}
          >
            {review.name}
          </Typography>
          {review.verified && (
            <Stack direction="row" alignItems="center" gap={0.3}>
              <CheckmarkCircle24Filled
                style={{ fontSize: 13, color: main.primary }}
              />
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: 10.5,
                  color: main.primary,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                Verified Purchase
              </Typography>
            </Stack>
          )}
        </Stack>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 11,
            color: fg.tertiary,
            flexShrink: 0,
          }}
        >
          {review.date}
        </Typography>
      </Stack>
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: { xs: 13, sm: 13.5 },
          color: fg.secondary,
          lineHeight: 1.6,
        }}
      >
        {review.comment}
      </Typography>
    </Box>
  );
}

export default ReviewCard;
