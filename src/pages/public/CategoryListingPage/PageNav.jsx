import { Box, Stack } from "@mui/material";
import { palette, radius, typefaces } from "@/lib/theme";
import { useColor } from "@/contexts/color";

/** Numbered pagination. */
export default function PageNav({ page, totalPages, onPage }) {
  const { fg, border } = useColor();
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 2);
  return (
    <Stack direction="row" justifyContent="center" gap={1} sx={{ mt: 4 }} flexWrap="wrap">
      {pages.map((p, i) => (
        <Box key={p} component="button" type="button" onClick={() => { onPage(p); window.scrollTo({ top: 0 }); }} disabled={p === page}
          sx={{ minWidth: 42, height: 42, px: 1, cursor: p === page ? "default" : "pointer", borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, color: p === page ? "#fff" : fg.primary, backgroundColor: p === page ? palette.primary : "transparent", border: `1.5px solid ${p === page ? palette.primary : border.primary}`, ml: i && p - pages[i - 1] > 1 ? 2 : 0, transition: "all .2s", "&:hover:not(:disabled)": { borderColor: palette.accent, transform: "translateY(-2px)" } }}>{p}</Box>
      ))}
    </Stack>
  );
}
