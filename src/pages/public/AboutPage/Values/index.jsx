// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { spacingTokens, typefaces, radiusTokens } from "@/lib/theme";
import { VALUES } from "../data";

export default function Values({ bg, border, fg }) {
  return (
    <Box
      sx={{
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        py: { xs: 6, md: 8 },
      }}
    >
      <Typography
        data-aos="fade-up"
        sx={{
          fontFamily: typefaces.display,
          fontSize: { xs: 24, md: 30 },
          fontWeight: 700,
          color: fg.primary,
          textAlign: "center",
          mb: 5,
        }}
      >
        What we stand for
      </Typography>
      <Stack direction="row" flexWrap="wrap" gap={2.5}>
        {VALUES.map((v, i) => {
          const Icon = v.icon;
          return (
            <Stack
              key={v.title}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              gap={1.2}
              sx={{
                flex: "1 1 240px",
                p: 3,
                borderRadius: radiusTokens.lg,
                border: `1px solid ${border.primary}`,
                backgroundColor: bg.secondary,
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: `0 16px 30px -16px ${v.color}55`,
                },
              }}
            >
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: `${v.color}1a`,
                }}
              >
                <Icon style={{ fontSize: 22, color: v.color }} />
              </Box>
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: 16,
                  fontWeight: 700,
                  color: fg.primary,
                }}
              >
                {v.title}
              </Typography>
              <Typography
                sx={{
                  fontFamily: typefaces.primary,
                  fontSize: 13.5,
                  color: fg.secondary,
                  lineHeight: 1.6,
                }}
              >
                {v.body}
              </Typography>
            </Stack>
          );
        })}
      </Stack>
    </Box>
  );
}
