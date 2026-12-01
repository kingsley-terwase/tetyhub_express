import { Box, MenuItem, Select, Slider, Stack, Typography } from "@mui/material";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { palette, radius, typefaces } from "@/lib/theme";
import { SORTS } from "./useCategoryPage";

const Label = ({ children }) => {
  const { fg } = useColor();
  return <Typography sx={{ mb: 1, fontFamily: typefaces.display, fontWeight: 900, fontSize: 12.5, letterSpacing: ".08em", color: fg.tertiary }}>{children}</Typography>;
};

/** Sort + price filters for the category page. */
export default function FiltersPanel({ sort, maxPrice, priceCeiling, set }) {
  const { bg, border } = useColor();
  const ceiling = Math.max(1000, Math.ceil(priceCeiling / 1000) * 1000);
  const value = maxPrice || ceiling;
  return (
    <Stack gap={3} sx={{ p: 2.5, borderRadius: radius[8], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}` }}>
      <Box>
        <Label>SORT BY</Label>
        <Select fullWidth size="small" value={sort} onChange={(e) => set({ sort: e.target.value === "relevance" ? null : e.target.value })} sx={{ borderRadius: radius.full, fontWeight: 700 }}>
          {SORTS.map((s) => <MenuItem key={s.id} value={s.id}>{s.label}</MenuItem>)}
        </Select>
      </Box>
      <Box>
        <Label>MAX PRICE · {formatNaira(value)}</Label>
        <Slider value={value} min={500} max={ceiling} step={500} onChange={(_, v) => set({ max: v >= ceiling ? null : v })} sx={{ color: palette.accent }} aria-label="Maximum price" />
      </Box>
      <Box component="button" type="button" onClick={() => set({ sort: null, max: null, q: null, subcategory: null })} sx={{ py: 1, cursor: "pointer", border: 0, background: "none", fontWeight: 800, fontFamily: typefaces.body, fontSize: 14, color: palette.primary, "&:hover": { textDecoration: "underline" } }}>Reset filters</Box>
    </Stack>
  );
}
