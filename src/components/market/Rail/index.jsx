import { useRef, useState, useEffect, useCallback } from "react";
import { Box } from "@mui/material";
import { ChevronLeft24Regular, ChevronRight24Regular } from "@fluentui/react-icons";
import { useColor } from "@/contexts/color";
import { shadowColors } from "@/lib/theme";

/** Horizontal scroll-snap rail with hover arrows. Children should have a fixed width. */
export default function Rail({ children, gap = 16, sx }) {
  const ref = useRef(null);
  const { bg, fg, theme } = useColor();
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => { measure(); }, [measure, children]);

  const scroll = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.85, behavior: "smooth" });
  const arrow = (dir, hidden) => (
    <Box component="button" type="button" aria-label={dir < 0 ? "Scroll left" : "Scroll right"} onClick={() => scroll(dir)}
      sx={{ position: "absolute", top: "40%", [dir < 0 ? "left" : "right"]: 4, zIndex: 3, width: 42, height: 42, border: 0, borderRadius: "50%", cursor: "pointer", display: { xs: "none", md: hidden ? "none" : "grid" }, placeItems: "center", color: fg.primary, backgroundColor: bg.tertiary, boxShadow: shadowColors[theme].lg, transition: "transform .2s", "&:hover": { transform: "scale(1.12)" } }}>
      {dir < 0 ? <ChevronLeft24Regular /> : <ChevronRight24Regular />}
    </Box>
  );

  return (
    <Box sx={{ position: "relative", ...sx }}>
      {arrow(-1, edge.start)}
      <Box ref={ref} onScroll={measure} className="th-hide-scroll"
        sx={{ display: "flex", gap: `${gap}px`, overflowX: "auto", scrollSnapType: "x proximity", px: { xs: 2, md: 3 }, pb: 2, "& > *": { scrollSnapAlign: "start", flexShrink: 0 } }}>
        {children}
      </Box>
      {arrow(1, edge.end)}
    </Box>
  );
}
