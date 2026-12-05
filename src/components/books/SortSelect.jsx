import { Box } from "@mui/material";
import { ChevronDown24Regular } from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { radius, typefaces } from "@/lib/theme";

/** Compact native select styled for the public pages. */
export default function SortSelect({ value, onChange, options, label = "Sort" }) {
  const { fg, border, bg } = useColor();
  return (
    <Box sx={{ position: "relative", flexShrink: 0 }}>
      <Box component="select" aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}
        sx={{ appearance: "none", cursor: "pointer", height: 40, pl: 1.75, pr: 4, borderRadius: radius.full, border: `1px solid ${border.primary}`, backgroundColor: bg.tertiary, color: fg.primary, fontFamily: typefaces.display, fontWeight: 800, fontSize: 13.5 }}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </Box>
      <ChevronDown24Regular style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: fg.tertiary, pointerEvents: "none" }} />
    </Box>
  );
}
