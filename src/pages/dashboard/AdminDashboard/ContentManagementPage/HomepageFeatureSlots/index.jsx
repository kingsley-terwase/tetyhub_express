// @ts-nocheck
import { SectionCard } from "../../data";
import { Stack, Typography, Box } from "@mui/material";
import { typefaces, radiusTokens, palette } from "@/lib/theme";
import { FEATURED } from "../data";
import { Add24Regular, Star24Filled } from "@fluentui/react-icons";

export default function HomepageFeatureSlots({ border, fg, main, tab }) {
  return (
    tab === "featured" && (
      <SectionCard noPadding>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ px: { xs: 1.75, sm: 2.4 }, py: 1.8 }}
        >
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontWeight: 800,
              fontSize: 14,
              color: fg.primary,
            }}
          >
            Homepage feature slots ({FEATURED.length}/6)
          </Typography>
          <Stack
            direction="row"
            alignItems="center"
            gap={0.6}
            sx={{
              backgroundColor: main.primary,
              color: "#fff",
              borderRadius: radiusTokens.sm ?? 8,
              px: 1.4,
              py: 0.8,
              cursor: "pointer",
            }}
          >
            <Add24Regular style={{ fontSize: 14 }} />
            <Typography sx={{ fontSize: 12, fontWeight: 700 }}>
              Add listing
            </Typography>
          </Stack>
        </Stack>
        <Stack>
          {FEATURED.map((f) => (
            <Stack
              key={f.id}
              direction="row"
              alignItems="center"
              gap={1.4}
              sx={{
                px: { xs: 1.75, sm: 2.4 },
                py: 1.3,
                borderTop: `1px solid ${border.primary}`,
              }}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: radiusTokens.sm ?? 8,
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <Box
                  component="img"
                  src={f.image}
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Box>
              <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
                <Typography
                  sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
                  noWrap
                >
                  {f.title}
                </Typography>
                <Typography
                  sx={{ fontSize: 11.5, color: fg.tertiary }}
                  noWrap
                >
                  {f.seller}
                </Typography>
              </Stack>
              <Star24Filled
                style={{ fontSize: 16, color: palette.warning, flexShrink: 0 }}
              />
            </Stack>
          ))}
        </Stack>
      </SectionCard>
    )
  );
}
