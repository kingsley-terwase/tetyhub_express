// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { SectionCard } from "../../SellerUi";
import { typefaces, palette } from "@/lib/theme";
import { Star24Filled } from "@fluentui/react-icons";

export default function Reviews({ avg, border, distribution, fg, reviews }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "220px 1fr" },
        gap: { xs: 2, sm: 2.6 },
        mb: { xs: 2.4, md: 3 },
      }}
    >
      <SectionCard border={border}>
        <Stack alignItems="center" gap={0.4}>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontWeight: 800,
              fontSize: 32,
              color: fg.primary,
            }}
          >
            {avg}
          </Typography>
          <Stack direction="row" gap={0.2}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star24Filled
                key={i}
                style={{
                  fontSize: 15,
                  color: i < Math.round(avg) ? palette.warning : border.primary,
                }}
              />
            ))}
          </Stack>
          <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
            {reviews.length} reviews
          </Typography>
        </Stack>
      </SectionCard>
      <SectionCard border={border}>
        <Stack gap={0.9}>
          {[5, 4, 3, 2, 1].map((star) => (
            <Stack key={star} direction="row" alignItems="center" gap={1}>
              <Typography
                sx={{ fontSize: 11.5, color: fg.tertiary, width: 12 }}
              >
                {star}
              </Typography>
              <Star24Filled style={{ fontSize: 12, color: palette.warning }} />
              <Box
                sx={{
                  flexGrow: 1,
                  height: 6,
                  borderRadius: 999,
                  backgroundColor: `${fg.secondary}14`,
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    width: `${(distribution[star] / reviews.length) * 100}%`,
                    height: "100%",
                    backgroundColor: palette.warning,
                  }}
                />
              </Box>
              <Typography
                sx={{
                  fontSize: 11.5,
                  color: fg.tertiary,
                  width: 18,
                  textAlign: "right",
                }}
              >
                {distribution[star]}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </SectionCard>
    </Box>
  );
}
