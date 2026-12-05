import { Box, Stack, Typography } from "@mui/material";
import { useColor } from "@/contexts/color";
import { formatBytes } from "@/services/books/constants";
import { palette, radius, typefaces } from "@/lib/theme";

const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-NG", { year: "numeric", month: "long", day: "numeric" });

/** Description, tags and a details table. */
export default function BookFacts({ book }) {
  const { fg, border, bg } = useColor();
  const rows = [
    ["Pages", book.pages || "—"], ["Language", book.language], ["Category", book.category], ["Format", `PDF · ${formatBytes(book.fileSize)}`],
    ["Published", fmtDate(book.createdAt)], ["Readers", Number(book.reads).toLocaleString("en-NG")],
  ];
  return (
    <Stack gap={3}>
      <Box>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 20, mb: 1, color: fg.primary }}>About this book</Typography>
        <Typography sx={{ fontSize: 15.5, lineHeight: 1.8, color: fg.secondary, whiteSpace: "pre-line" }}>{book.description}</Typography>
        {book.tags?.length > 0 && (
          <Stack direction="row" gap={1} flexWrap="wrap" sx={{ mt: 2 }}>
            {book.tags.map((t) => <Box key={t} sx={{ px: 1.4, py: 0.4, borderRadius: radius.full, fontSize: 12.5, fontWeight: 700, color: palette.primary, backgroundColor: `${palette.primary}14` }}>#{t}</Box>)}
          </Stack>
        )}
      </Box>
      <Box sx={{ borderRadius: radius[6], border: `1px solid ${border.secondary}`, backgroundColor: bg.tertiary, overflow: "hidden" }}>
        {rows.map(([k, v], i) => (
          <Stack key={k} direction="row" justifyContent="space-between" sx={{ px: 2.25, py: 1.4, borderTop: i ? `1px solid ${border.secondary}` : 0 }}>
            <Typography sx={{ fontSize: 14, color: fg.tertiary, fontWeight: 700 }}>{k}</Typography>
            <Typography sx={{ fontSize: 14, color: fg.primary, fontWeight: 800 }}>{v}</Typography>
          </Stack>
        ))}
      </Box>
    </Stack>
  );
}
