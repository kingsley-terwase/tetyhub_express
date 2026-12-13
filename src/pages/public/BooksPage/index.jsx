import { Box, Stack, Typography } from "@mui/material";
import { BookOpen24Regular } from "@fluentui/react-icons";
import { Container, Reveal } from "@/components/brand";
import { AdSlot } from "@/components/ads";
import { BookCard, SortSelect } from "@/components/books";
import { CtaBand } from "@/components/marketing";
import { GridSkeleton } from "@/components/skeletons";
import { useColor } from "@/contexts/color";
import { BOOK_SORTS } from "@/services/books/constants";
import { palette, radius, typefaces } from "@/lib/theme";
import BooksHero from "./BooksHero";
import { useBookFilters } from "./useBookFilters";

export default function BooksPage() {
  const { bg, fg, border } = useColor();
  const f = useBookFilters();
  return (
    <Box sx={{ backgroundColor: bg.dashboard }}>
      <BooksHero query={f.query} onQuery={f.setQuery} category={f.category} onCategory={f.setCategory} />
      <Container sx={{ maxWidth: 1400, py: { xs: 4, md: 6 } }}>
        <AdSlot placement="books-top" sx={{ mb: 3 }} />
        <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ sm: "center" }} justifyContent="space-between" gap={1.5} sx={{ mb: 2.5 }}>
          <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 20, color: fg.primary }}>
            {f.loading ? "Finding books…" : `${f.total} book${f.total === 1 ? "" : "s"} found`}
          </Typography>
          <Stack direction="row" gap={1} alignItems="center">
            <Box component="button" type="button" onClick={() => f.setFree(!f.free)} aria-pressed={f.free}
              sx={{ height: 40, px: 1.75, cursor: "pointer", borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, fontSize: 13.5, color: f.free ? "#fff" : fg.primary, backgroundColor: f.free ? palette.success : "transparent", border: `1px solid ${f.free ? palette.success : border.primary}` }}>
              Free only
            </Box>
            <SortSelect value={f.sort} onChange={f.setSort} options={BOOK_SORTS} />
          </Stack>
        </Stack>
        {f.loading ? <GridSkeleton kind="book" count={10} /> : f.books.length === 0 ? (
          <Stack alignItems="center" className="th-pop" sx={{ py: 10, color: fg.secondary }}>
            <BookOpen24Regular style={{ fontSize: 56 }} /><Typography sx={{ mt: 1, fontWeight: 800 }}>No books match your search yet</Typography>
          </Stack>
        ) : (
          <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(4, 1fr)", xl: "repeat(5, 1fr)" } }}>
            {f.books.map((b, i) => <Reveal key={b.id} delay={(i % 4) * 70}><BookCard book={b} /></Reveal>)}
          </Box>
        )}
      </Container>
      <CtaBand title="Got a manuscript?" text="Upload your PDF, set your price and publish in minutes. Readers find you on TetyHub Books." actions={[{ label: "Publish a book", to: "/dashboard/seller/books/new", primary: true }]} />
    </Box>
  );
}
