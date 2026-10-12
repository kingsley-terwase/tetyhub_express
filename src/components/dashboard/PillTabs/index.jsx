import { useColor } from "@/contexts/color";
import { Stack, Box } from "@mui/material";
import { radius, typefaces, palette } from "@/lib/theme";

/* ─────────────────────────────── Tabs ─────────────────────────────── */

function PillTabs({ tabs, value, onChange }) {
  const { bg, fg, border } = useColor();
  return (
    <Stack direction="row" gap={0.5} sx={{ p: 0.5, borderRadius: radius.full, backgroundColor: bg.secondary, border: `1px solid ${border.secondary}`, width: "fit-content", maxWidth: "100%", overflowX: "auto" }}>
      {tabs.map((t) => {
        const active = t.id === value;
        return (
          <Box
            key={t.id}
            component="button"
            type="button"
            onClick={() => onChange(t.id)}
            sx={{
              border: 0,
              cursor: "pointer",
              px: 1.75,
              py: 0.75,
              borderRadius: radius.full,
              fontFamily: typefaces.body,
              fontSize: 13.5,
              fontWeight: 600,
              whiteSpace: "nowrap",
              color: active ? "#fff" : fg.secondary,
              backgroundColor: active ? palette.primary : "transparent",
              transition: "all .2s ease",
              "&:hover": { color: active ? "#fff" : fg.primary },
            }}
          >
            {t.label}
            {t.count !== undefined && (
              <Box component="span" sx={{ ml: 0.75, px: 0.75, borderRadius: radius.full, fontSize: 11.5, backgroundColor: active ? "rgba(255,255,255,0.25)" : border.primary }}>
                {t.count}
              </Box>
            )}
          </Box>
        );
      })}
    </Stack>
  );
}

export default PillTabs;
