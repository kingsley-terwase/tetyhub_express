import { useEffect } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";
import { BookCard, BookCover } from "@/components/books";
import { Container, Reveal } from "@/components/brand";
import { Stars } from "@/components/market";
import { Bone } from "@/components/skeletons";
import { useColor } from "@/contexts/color";
import { useBook, useBooks, useLibrary } from "@/Hooks/books";
import { paths, parseSlugId } from "@/lib/slug";
import { OWNER_ID } from "@/services/books/constants";
import { palette, typefaces } from "@/lib/theme";
import BookActions from "./BookActions";
import BookFacts from "./BookFacts";

function Loading() {
  return (
    <Container sx={{ maxWidth: 1180, py: 6, display: "grid", gap: 5, gridTemplateColumns: { xs: "1fr", md: "340px 1fr" } }}>
      <Stack gap={2}><Bone h="auto" r={10} sx={{ aspectRatio: "2 / 3" }} /><Bone h={120} r={16} /></Stack>
      <Stack gap={1.5}><Bone h={14} w={160} /><Bone h={42} w="70%" /><Bone h={16} w="35%" /><Bone h={200} sx={{ mt: 2 }} /></Stack>
    </Container>
  );
}

export default function BookDetailPage() {
  const { slugId } = useParams();
  const id = parseSlugId(slugId);
  const navigate = useNavigate();
  const { bg, fg } = useColor();
  const { data: book, isLoading, isError } = useBook(id);
  const { data: library = [] } = useLibrary();
  const related = useBooks({ category: book?.category ?? "all", limit: 8 });

  useEffect(() => { if (book && slugId !== paths.book(book).split("/").pop()) navigate(paths.book(book), { replace: true }); }, [book, slugId, navigate]);

  if (isLoading) return <Loading />;
  const isOwner = book?.ownerId === OWNER_ID;
  if (isError || !book || (book.status !== "published" && !isOwner)) {
    return (
      <Stack alignItems="center" gap={2} sx={{ py: 12, textAlign: "center" }}>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 28, color: fg.primary }}>This book isn’t available</Typography>
        <Button component={Link} to="/books" variant="contained" sx={{ textTransform: "none", fontWeight: 800, backgroundColor: palette.primary }}>Browse all books</Button>
      </Stack>
    );
  }
  const owned = library.some((b) => String(b.id) === String(book.id));
  const more = (related.data?.data || []).filter((b) => b.id !== book.id).slice(0, 5);
  return (
    <Box sx={{ backgroundColor: bg.dashboard, pb: 8 }}>
      <Container sx={{ maxWidth: 1180, pt: { xs: 3, md: 5 } }}>
        <Typography sx={{ fontSize: 13, color: fg.tertiary, mb: 3 }}>
          <Link to="/books" style={{ color: "inherit" }}>Books</Link> / {book.category}
        </Typography>
        <Box sx={{ display: "grid", gap: { xs: 4, md: 6 }, alignItems: "start", gridTemplateColumns: { xs: "1fr", md: "340px 1fr" } }}>
          <Stack gap={2.5} sx={{ position: { md: "sticky" }, top: { md: 140 }, maxWidth: { xs: 360, md: "none" }, mx: { xs: "auto", md: 0 }, width: "100%" }}>
            <BookCover book={book} className="th-pop" />
            <BookActions book={book} owned={owned} isOwner={isOwner} />
          </Stack>
          <Stack gap={3}>
            <Box>
              {book.status !== "published" && <Typography sx={{ mb: 1, fontWeight: 800, color: palette.warning }}>DRAFT · only you can see this</Typography>}
              <Typography component="h1" sx={{ fontFamily: typefaces.display, fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.1, fontSize: { xs: 32, md: 46 }, color: fg.primary }}>{book.title}</Typography>
              {book.subtitle && <Typography sx={{ mt: 1, fontSize: 19, color: fg.secondary }}>{book.subtitle}</Typography>}
              <Typography sx={{ mt: 1.5, fontSize: 16, fontWeight: 700, color: palette.primary }}>by {book.author}</Typography>
              {book.ratingCount > 0 && <Box sx={{ mt: 1 }}><Stars value={book.rating} count={book.ratingCount} /></Box>}
            </Box>
            <BookFacts book={book} />
          </Stack>
        </Box>
        {more.length > 0 && (
          <Box sx={{ mt: 8 }}>
            <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 24, mb: 2.5, color: fg.primary }}>More in {book.category}</Typography>
            <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(5, 1fr)" } }}>
              {more.map((b, i) => <Reveal key={b.id} delay={i * 60}><BookCard book={b} /></Reveal>)}
            </Box>
          </Box>
        )}
      </Container>
    </Box>
  );
}
