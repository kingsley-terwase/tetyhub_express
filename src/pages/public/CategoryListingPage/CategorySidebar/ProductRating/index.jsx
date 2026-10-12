// @ts-nocheck
import { Box, Stack, Radio, Typography } from "@mui/material";
import SectionLabel from "../SectionLabel";
import { RATINGS } from "../data";
import StarRow from "../StarRow";
import { typefaces } from "@/lib/theme";

export default function ProductRating({ border, fg, handleSelectRating, radioSx, rating }) {
  return (
    <Box sx={{ borderTop: `1px solid ${border.primary}`, pt: 2.5 }}>
      <SectionLabel>PRODUCT RATING</SectionLabel>
      <Stack gap={0.8}>
        {RATINGS.map((r) => (
          <Stack
            key={r}
            direction="row"
            alignItems="center"
            gap={0.8}
            onClick={() => handleSelectRating(r)}
            sx={{ cursor: "pointer" }}
          >
            <Radio size="small" checked={rating === r} sx={radioSx} />
            <StarRow count={r} />
            <Typography
              sx={{
                fontFamily: typefaces.primary,
                fontSize: 12.5,
                color: fg.secondary,
              }}
            >
              & above
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
