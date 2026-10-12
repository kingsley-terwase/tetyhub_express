import { Box, MenuItem, Select, Slider, Stack, Typography } from "@mui/material";
import { Star24Filled } from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { formatNaira, rules } from "@/config/platform";
import { palette, radius, typefaces } from "@/lib/theme";
import { SORTS } from "./useServiceFilters";

const Label = ({ children }) => {
  const { fg } = useColor();
  return <Typography sx={{ mb: 1, fontFamily: typefaces.display, fontWeight: 900, fontSize: 13, letterSpacing: ".06em", color: fg.tertiary }}>{children}</Typography>;
};

/** Sort, price and rating filters. */
export default function FilterPanel({ f }) {
  const { bg, fg, border } = useColor();
  return (
    <Stack gap={3} sx={{ p: 2.5, borderRadius: radius[8], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}` }}>
      <Box>
        <Label>SORT BY</Label>
        <Select fullWidth size="small" value={f.sort} onChange={(e) => f.setSort(e.target.value)} sx={{ borderRadius: radius.full, fontWeight: 700 }}>
          {SORTS.map((s) => <MenuItem key={s.id} value={s.id}>{s.label}</MenuItem>)}
        </Select>
      </Box>
      <Box>
        <Label>MAX PRICE · {formatNaira(f.maxPrice)}</Label>
        <Slider value={f.maxPrice} min={5000} max={rules.maxBookingValue} step={5000} onChange={(_, v) => f.setMaxPrice(v)} sx={{ color: palette.accent }} aria-label="Maximum price" />
      </Box>
      <Box>
        <Label>MINIMUM RATING</Label>
        <Stack direction="row" gap={1} flexWrap="wrap">
          {[0, 4, 4.5, 5].map((r) => (
            <Box key={r} component="button" type="button" onClick={() => f.setMinRating(r)} sx={{ display: "flex", alignItems: "center", gap: 0.5, px: 1.5, py: 0.6, cursor: "pointer", borderRadius: radius.full, fontWeight: 800, fontSize: 13, fontFamily: typefaces.body, color: f.minRating === r ? "#fff" : fg.primary, backgroundColor: f.minRating === r ? palette.primary : "transparent", border: `1.5px solid ${f.minRating === r ? palette.primary : border.primary}`, transition: "all .2s" }}>
              {r === 0 ? "Any" : <>{r}+ <Star24Filled style={{ fontSize: 14, color: f.minRating === r ? "#fff" : palette.accent }} /></>}
            </Box>
          ))}
        </Stack>
      </Box>
      <Box component="button" type="button" onClick={f.reset} sx={{ py: 1, cursor: "pointer", border: 0, background: "none", fontWeight: 800, fontFamily: typefaces.body, fontSize: 14, color: palette.primary, "&:hover": { textDecoration: "underline" } }}>Clear all filters</Box>
    </Stack>
  );
}
