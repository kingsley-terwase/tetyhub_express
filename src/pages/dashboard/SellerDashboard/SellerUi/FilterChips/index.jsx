// @ts-nocheck
import { Stack, Typography, Box } from "@mui/material";

// Individually-outlined filter chips, e.g. "All 10 · new 2 · returning 2"
export function FilterChips({ tabs, active, onChange, fg, border, main }) {
  return (
    <Stack
      direction="row"
      gap={0.9}
      sx={{
        overflowX: "auto",
        WebkitOverflowScrolling: "touch",
        "&::-webkit-scrollbar": { display: "none" },
        scrollbarWidth: "none",
        pb: 0.2,
      }}
    >
      {tabs.map((t) => {
        const isActive = t.key === active;
        return (
          <Stack
            key={t.key}
            direction="row"
            alignItems="center"
            gap={0.7}
            onClick={() => onChange(t.key)}
            sx={{
              flexShrink: 0,
              border: `1.5px solid ${isActive ? main.primary : border.primary}`,
              color: isActive ? main.primary : fg.secondary,
              borderRadius: 999,
              px: 1.5,
              py: 0.75,
              cursor: "pointer",
              transition: "all 0.15s ease",
            }}
          >
            <Typography sx={{ fontSize: 12.5, fontWeight: 700 }}>
              {t.label}
            </Typography>
            {t.count != null && (
              <Box
                sx={{
                  fontSize: 11,
                  fontWeight: 700,
                  backgroundColor: isActive
                    ? `${main.primary}1c`
                    : `${fg.secondary}1a`,
                  borderRadius: 999,
                  px: 0.8,
                  minWidth: 18,
                  textAlign: "center",
                }}
              >
                {t.count}
              </Box>
            )}
          </Stack>
        );
      })}
    </Stack>
  );
}

export default FilterChips;
