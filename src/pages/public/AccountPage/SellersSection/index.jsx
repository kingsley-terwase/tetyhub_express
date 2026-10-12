// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { CheckmarkCircle24Filled, Star24Filled } from "@fluentui/react-icons";
import { palette, radiusTokens } from "@/lib/theme";
import SectionHeader from "../SectionHeader";
import { SELLERS } from "../data";
import SectionCard from "../SectionCard";

function SellersSection({ bg, fg, border, main }) {
  return (
    <Box>
      <SectionHeader
        title="Followed Sellers"
        subtitle="Stores and providers you're keeping an eye on."
        fg={fg}
      />
      <Stack gap={1.2}>
        {SELLERS.map((s) => (
          <SectionCard key={s.name} border={border} bg={bg}>
            <Stack direction="row" alignItems="center" gap={1.4}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  backgroundColor: main.primary,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 16,
                  flexShrink: 0,
                }}
              >
                {s.name.charAt(0)}
              </Box>
              <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
                <Stack direction="row" alignItems="center" gap={0.5}>
                  <Typography
                    sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}
                  >
                    {s.name}
                  </Typography>
                  <CheckmarkCircle24Filled
                    style={{ fontSize: 14, color: main.primary }}
                  />
                </Stack>
                <Stack direction="row" alignItems="center" gap={0.4}>
                  <Star24Filled style={{ fontSize: 12, color: palette.warning }} />
                  <Typography sx={{ fontSize: 12, color: fg.tertiary }}>
                    {s.rating} · {s.category}
                  </Typography>
                </Stack>
              </Stack>
              <Box
                sx={{
                  border: `1px solid ${border.primary}`,
                  borderRadius: radiusTokens.sm ?? 8,
                  px: 1.6,
                  py: 0.7,
                  fontSize: 12,
                  fontWeight: 700,
                  color: fg.primary,
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                Unfollow
              </Box>
            </Stack>
          </SectionCard>
        ))}
      </Stack>
    </Box>
  );
}

export default SellersSection;
