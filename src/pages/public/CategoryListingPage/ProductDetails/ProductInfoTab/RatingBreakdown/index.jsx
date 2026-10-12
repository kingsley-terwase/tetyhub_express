// @ts-nocheck
import { Stack, Typography, Box } from "@mui/material";
import { typefaces, palette } from "@/lib/theme";

function RatingBreakdown({ breakdown, fg, border }) {
  return (
    <Stack gap={0.9} sx={{ width: "100%", maxWidth: { xs: "100%", sm: 320 } }}>
      {breakdown.map((row) => (
        <Stack key={row.stars} direction="row" alignItems="center" gap={1}>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: { xs: 11, sm: 12 },
              color: fg.tertiary,
              width: 32,
              flexShrink: 0,
            }}
          >
            {row.stars}★
          </Typography>
          <Box
            sx={{
              flexGrow: 1,
              height: 6,
              borderRadius: 4,
              backgroundColor: border.primary,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                width: `${row.percent}%`,
                height: "100%",
                backgroundColor: palette.warning,
              }}
            />
          </Box>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: { xs: 11, sm: 11.5 },
              color: fg.tertiary,
              width: 30,
              flexShrink: 0,
              textAlign: "right",
            }}
          >
            {row.percent}%
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}

export default RatingBreakdown;
