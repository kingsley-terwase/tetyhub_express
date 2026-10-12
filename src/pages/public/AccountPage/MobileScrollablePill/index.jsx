// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, radiusTokens, palette, typefaces } from "@/lib/theme";

export default function MobileScrollablePill({ activeSection, allItems, bg, border, fg, main, railRef, setActiveSection }) {
  return (
    <Box
      sx={{
        display: { xs: "block", md: "none" },
        position: "sticky",
        top: 0,
        zIndex: 5,
        backgroundColor: bg.primary,
        borderBottom: `1px solid ${border.primary}`,
        py: 1,
      }}
    >
      <Box sx={{ position: "relative", px: spacingTokens.md }}>
        <Box
          ref={railRef}
          sx={{
            display: "flex",
            gap: 1,
            overflowX: "auto",
            "&::-webkit-scrollbar": { display: "none" },
            scrollbarWidth: "none",
          }}
        >
          {allItems.map((item) => {
            const active = activeSection === item.key;
            const Icon = item.icon;
            return (
              <Stack
                key={item.key}
                direction="row"
                alignItems="center"
                gap={0.6}
                onClick={() =>
                  item.key === "close"
                    ? setActiveSection(item.key)
                    : setActiveSection(item.key)
                }
                sx={{
                  flexShrink: 0,
                  px: 1.6,
                  py: 0.8,
                  borderRadius: radiusTokens.full ?? 999,
                  border: `1px solid ${active ? main.primary : border.primary}`,
                  backgroundColor: active ? main.primary : "transparent",
                  color: active
                    ? "#fff"
                    : item.danger
                      ? palette.danger
                      : fg.primary,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                <Icon style={{ fontSize: 15 }} />
                <Typography
                  sx={{
                    fontFamily: typefaces.primary,
                    fontSize: 12.5,
                    fontWeight: 600,
                  }}
                >
                  {item.label}
                </Typography>
              </Stack>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
