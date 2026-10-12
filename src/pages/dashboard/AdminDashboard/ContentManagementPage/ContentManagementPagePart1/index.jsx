// @ts-nocheck
import { SectionCard } from "../../data";
import { Stack, Box, Typography, Switch } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { Image24Regular } from "@fluentui/react-icons";

export default function ContentManagementPagePart1({ banners, border, fg, main, tab, toggleBanner }) {
  return (
    tab === "banners" && (
      <SectionCard noPadding>
        <Stack>
          {banners.map((b, i) => (
            <Stack
              key={b.id}
              direction="row"
              alignItems="center"
              gap={1.4}
              sx={{
                px: { xs: 1.75, sm: 2.4 },
                py: 1.5,
                borderTop: i === 0 ? "none" : `1px solid ${border.primary}`,
              }}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: radiusTokens.sm ?? 8,
                  backgroundColor: `${main.primary}16`,
                  color: main.primary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Image24Regular style={{ fontSize: 17 }} />
              </Box>
              <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
                <Typography
                  sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}
                >
                  {b.title}
                </Typography>
                <Typography
                  sx={{ fontSize: 11.5, color: fg.tertiary }}
                  noWrap
                >
                  {b.cta}
                </Typography>
              </Stack>
              <Switch
                checked={b.active}
                onChange={() => toggleBanner(b.id)}
                sx={{
                  flexShrink: 0,
                  "& .MuiSwitch-switchBase.Mui-checked": {
                    color: main.primary,
                  },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: main.primary,
                  },
                }}
              />
            </Stack>
          ))}
        </Stack>
      </SectionCard>
    )
  );
}
