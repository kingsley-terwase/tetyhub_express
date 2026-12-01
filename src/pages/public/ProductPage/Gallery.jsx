import { useState } from "react";
import { Box, Stack } from "@mui/material";
import { SmartImage } from "@/components/market";
import { useColor } from "@/contexts/color";
import { palette, radius } from "@/lib/theme";

/** Main image with cursor-follow zoom + thumbnails. */
export default function Gallery({ images, name, discount, active, onSelect }) {
  const { border } = useColor();
  const [origin, setOrigin] = useState("50% 50%");
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`); };
  return (
    <Stack direction={{ xs: "column-reverse", md: "row" }} gap={2}>
      {images.length > 1 && (
        <Stack direction={{ xs: "row", md: "column" }} gap={1.25} className="th-hide-scroll" sx={{ overflow: "auto", maxHeight: { md: 520 } }}>
          {images.map((src, i) => (
            <Box key={src + i} onClick={() => onSelect(i)} sx={{ width: 72, flexShrink: 0, cursor: "pointer", borderRadius: radius[5], overflow: "hidden", border: `2px solid ${i === active ? palette.accent : border.secondary}`, opacity: i === active ? 1 : 0.7, transition: "all .2s", "&:hover": { opacity: 1 } }}>
              <SmartImage src={src} alt={`${name} ${i + 1}`} ratio="1 / 1" />
            </Box>
          ))}
        </Stack>
      )}
      <Box onMouseMove={move} className="th-zoom" sx={{ position: "relative", flexGrow: 1, overflow: "hidden", borderRadius: radius[8], cursor: "zoom-in", border: `1px solid ${border.secondary}`, "&:hover img": { transform: "scale(1.9)" } }}>
        <SmartImage key={active} src={images[active]} alt={name} ratio="1 / 1" className="th-pop" imgSx={{ transformOrigin: origin, transition: "transform .25s ease-out" }} />
        {discount && <Box sx={{ position: "absolute", top: 14, right: 14, px: 1.5, py: 0.5, borderRadius: radius.full, fontWeight: 900, fontSize: 14, color: "#fff", backgroundColor: palette.hot }}>-{discount}%</Box>}
      </Box>
    </Stack>
  );
}
