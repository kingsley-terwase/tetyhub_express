// @ts-nocheck
import { useColor } from "@/contexts/color";
import { Stack, Box, Typography } from "@mui/material";
import { typefaces } from "@/lib/theme";

// Segmented pill tabs — used for Pending/Approved/Rejected style filters.
export function PillTabs({ tabs, value, onChange, counts }) {
  const { fg, border, main, bg } = useColor();
  return (
    <Stack
      direction="row"
      gap={0.6}
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: 999,
        p: 0.5,
        width: "fit-content",
        maxWidth: "100%",
        overflowX: "auto",
      }}
    >
      {tabs.map((t) => {
        const active = t.key === value;
        return (
          <Box
            key={t.key}
            onClick={() => onChange(t.key)}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.7,
              px: 1.6,
              py: 0.7,
              borderRadius: 999,
              cursor: "pointer",
              flexShrink: 0,
              backgroundColor: active ? main.primary : "transparent",
              color: active ? "#fff" : fg.secondary,
              transition: "all 0.15s ease",
            }}
          >
            <Typography
              sx={{ fontSize: 12.5, fontWeight: 700, fontFamily: typefaces.primary }}
            >
              {t.label}
            </Typography>
            {counts?.[t.key] != null && (
              <Box
                sx={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  borderRadius: 999,
                  px: 0.7,
                  minWidth: 16,
                  textAlign: "center",
                  backgroundColor: active
                    ? "rgba(255,255,255,0.25)"
                    : bg.secondary,
                  color: active ? "#fff" : fg.tertiary,
                }}
              >
                {counts[t.key]}
              </Box>
            )}
          </Box>
        );
      })}
    </Stack>
  );
}

export default PillTabs;
