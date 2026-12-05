import { useState } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { Library24Regular } from "@fluentui/react-icons";
import { Link } from "react-router-dom";
import { BookCard } from "@/components/books";
import { Container, Reveal } from "@/components/brand";
import { GridSkeleton } from "@/components/skeletons";
import { useColor } from "@/contexts/color";
import { useLibrary } from "@/Hooks/books";
import { paths } from "@/lib/slug";
import { palette, radius, typefaces } from "@/lib/theme";

const TABS = [{ key: "all", label: "All" }, { key: "free", label: "Free" }, { key: "paid", label: "Purchased" }];

export default function LibraryPage() {
  const { bg, fg, border } = useColor();
  const [tab, setTab] = useState("all");
  const { data = [], isLoading } = useLibrary();
  const rows = data.filter((b) => tab === "all" || (tab === "free" ? !b.paid : b.paid > 0));
  return (
    <Box sx={{ backgroundColor: bg.dashboard, minHeight: "60vh" }}>
      <Container sx={{ maxWidth: 1400, py: { xs: 4, md: 6 } }}>
        <Stack direction="row" alignItems="center" gap={1.5} sx={{ mb: 0.5 }}>
          <Library24Regular style={{ fontSize: 32, color: palette.primary }} />
          <Typography component="h1" sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: { xs: 28, md: 38 }, color: fg.primary }}>My library</Typography>
        </Stack>
        <Typography sx={{ color: fg.secondary, mb: 3 }}>Everything you’ve added or bought, ready to read.</Typography>
        <Stack direction="row" gap={1} sx={{ mb: 3 }}>
          {TABS.map((t) => (
            <Box key={t.key} component="button" type="button" onClick={() => setTab(t.key)}
              sx={{ px: 2, height: 38, cursor: "pointer", borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, fontSize: 13.5, color: tab === t.key ? "#fff" : fg.primary, backgroundColor: tab === t.key ? palette.primary : "transparent", border: `1px solid ${tab === t.key ? palette.primary : border.primary}` }}>{t.label}</Box>
          ))}
        </Stack>
        {isLoading ? <GridSkeleton kind="book" count={5} /> : rows.length === 0 ? (
          <Stack alignItems="center" gap={1.5} className="th-pop" sx={{ py: 9, textAlign: "center" }}>
            <Typography sx={{ fontWeight: 900, fontSize: 20, color: fg.primary }}>Your shelf is empty</Typography>
            <Typography sx={{ color: fg.secondary }}>Find something to read, free books are one tap away.</Typography>
            <Button component={Link} to="/books" variant="contained" sx={{ textTransform: "none", fontWeight: 800, borderRadius: radius.full, px: 3, backgroundColor: palette.primary }}>Browse books</Button>
          </Stack>
        ) : (
          <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(4, 1fr)", xl: "repeat(5, 1fr)" } }}>
            {rows.map((b, i) => <Reveal key={b.id} delay={(i % 4) * 70}><BookCard book={b} cta="Read" to={`${paths.book(b)}/read`} /></Reveal>)}
          </Box>
        )}
      </Container>
    </Box>
  );
}
