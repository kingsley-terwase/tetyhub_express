import { useColor } from "@/contexts/color";
import { Box, Stack, Typography, Skeleton } from "@mui/material";
import { radius, shadowColors, typefaces, palette } from "@/lib/theme";
import { alpha } from "@/config/brand";
import { ArrowTrending24Filled, ArrowDown24Filled } from "@fluentui/react-icons";
import { useTone } from "../lib";

/* ────────────────────────────── StatCard ────────────────────────────── */

function StatCard({ label, value, delta, hint, icon: Icon, tone = "primary", loading, onClick }) {
  const { bg, fg, border, theme } = useColor();
  const t = useTone(tone);
  const up = typeof delta === "number" ? delta >= 0 : null;
  return (
    <Box
      onClick={onClick}
      sx={{
        p: 2.5,
        borderRadius: radius[8],
        border: `1px solid ${border.primary}`,
        backgroundColor: bg.tertiary,
        boxShadow: shadowColors[theme].soft,
        cursor: onClick ? "pointer" : "default",
        transition: "transform .2s ease, box-shadow .2s ease",
        "&:hover": onClick ? { transform: "translateY(-2px)", boxShadow: shadowColors[theme].spread } : undefined,
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Typography sx={{ fontSize: 13.5, fontWeight: 500, color: fg.secondary }}>{label}</Typography>
        {Icon && (
          <Box sx={{ width: 36, height: 36, borderRadius: radius[4], display: "grid", placeItems: "center", color: t.primary, backgroundColor: t.secondary }}>
            <Icon style={{ fontSize: 20 }} />
          </Box>
        )}
      </Stack>
      {loading ? (
        <Skeleton width="60%" height={40} sx={{ mt: 1 }} />
      ) : (
        <Typography sx={{ mt: 1.25, fontFamily: typefaces.display, fontWeight: 800, fontSize: 28, letterSpacing: "-0.03em", lineHeight: 1.1, color: fg.primary }}>
          {value}
        </Typography>
      )}
      <Stack direction="row" alignItems="center" gap={0.75} sx={{ mt: 1, minHeight: 20 }}>
        {up !== null && (
          <Stack direction="row" alignItems="center" gap={0.25} sx={{ px: 0.75, py: 0.2, borderRadius: radius.full, fontSize: 12, fontWeight: 700, color: up ? palette.success : palette.danger, backgroundColor: alpha(up ? palette.success : palette.danger, 0.12) }}>
            {up ? <ArrowTrending24Filled style={{ fontSize: 13 }} /> : <ArrowDown24Filled style={{ fontSize: 13 }} />}
            {Math.abs(delta)}%
          </Stack>
        )}
        {hint && <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{hint}</Typography>}
      </Stack>
    </Box>
  );
}

export default StatCard;
