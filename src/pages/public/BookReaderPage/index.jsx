import { useEffect, useRef } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { ArrowDownload24Regular, ArrowLeft24Regular, FullScreenMaximize24Regular, Open24Regular } from "@fluentui/react-icons";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Bone } from "@/components/skeletons";
import { useColor } from "@/contexts/color";
import { useBook, useBookFile, useLibrary } from "@/Hooks/books";
import { booksApi } from "@/services/api";
import { paths, parseSlugId, slugify } from "@/lib/slug";
import { OWNER_ID } from "@/services/books/constants";
import { palette, radius, typefaces } from "@/lib/theme";

const BAR_BTN = { textTransform: "none", fontWeight: 800, borderRadius: radius.full, whiteSpace: "nowrap" };

export default function BookReaderPage() {
  const { slugId } = useParams();
  const id = parseSlugId(slugId);
  const navigate = useNavigate();
  const frame = useRef(null);
  const { bg, fg, border } = useColor();
  const { data: book, isLoading } = useBook(id);
  const { data: library, isLoading: libLoading } = useLibrary();
  const access = Boolean(book) && (book.price === 0 || book.ownerId === OWNER_ID || (library || []).some((b) => String(b.id) === String(book.id)));
  const { url, error } = useBookFile(id, access);

  useEffect(() => { if (access) booksApi.recordRead(id); }, [access, id]);
  useEffect(() => {
    if (!isLoading && !libLoading && book && !access) navigate(paths.book(book), { replace: true });
  }, [isLoading, libLoading, book, access, navigate]);

  if (!isLoading && !book) {
    return <Stack alignItems="center" gap={2} sx={{ py: 12 }}><Typography sx={{ fontWeight: 900, fontSize: 24 }}>Book not found</Typography><Button component={Link} to="/books">Back to books</Button></Stack>;
  }
  const back = book ? paths.book(book) : "/books";
  const fullscreen = () => frame.current?.requestFullscreen?.();
  return (
    <Box sx={{ backgroundColor: bg.dashboard, py: 2, px: { xs: 1, md: 3 } }}>
      <Stack direction={{ xs: "column", md: "row" }} alignItems={{ md: "center" }} justifyContent="space-between" gap={1.5} sx={{ mb: 1.5, maxWidth: 1400, mx: "auto" }}>
        <Stack direction="row" alignItems="center" gap={1.5} sx={{ minWidth: 0 }}>
          <Button component={Link} to={back} startIcon={<ArrowLeft24Regular />} sx={{ ...BAR_BTN, color: fg.primary, border: `1px solid ${border.primary}` }}>Back</Button>
          <Box sx={{ minWidth: 0 }}>
            <Typography noWrap sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 18, color: fg.primary }}>{book?.title || "Loading…"}</Typography>
            <Typography noWrap sx={{ fontSize: 13, color: fg.secondary }}>{book ? `by ${book.author}` : " "}</Typography>
          </Box>
        </Stack>
        <Stack direction="row" gap={1} flexWrap="wrap">
          <Button disabled={!url} onClick={fullscreen} startIcon={<FullScreenMaximize24Regular />} sx={{ ...BAR_BTN, color: fg.primary, border: `1px solid ${border.primary}` }}>Full screen</Button>
          <Button disabled={!url} component="a" href={url || undefined} target="_blank" rel="noreferrer" startIcon={<Open24Regular />} sx={{ ...BAR_BTN, color: fg.primary, border: `1px solid ${border.primary}` }}>Open in new tab</Button>
          <Button disabled={!url} component="a" href={url || undefined} download={`${slugify(book?.title) || "book"}.pdf`} startIcon={<ArrowDownload24Regular />} variant="contained" sx={{ ...BAR_BTN, backgroundColor: palette.primary }}>Download</Button>
        </Stack>
      </Stack>
      <Box sx={{ maxWidth: 1400, mx: "auto", height: "calc(100vh - 190px)", minHeight: 520, borderRadius: radius[6], overflow: "hidden", border: `1px solid ${border.secondary}`, backgroundColor: "#525659" }}>
        {error ? (
          <Stack alignItems="center" justifyContent="center" sx={{ height: "100%", color: "#fff", p: 3, textAlign: "center" }}><Typography>We couldn’t open this file. Please try again.</Typography></Stack>
        ) : url ? (
          <Box ref={frame} component="iframe" title={`Reading ${book.title}`} src={`${url}#view=FitH`} sx={{ width: "100%", height: "100%", border: 0, display: "block", backgroundColor: "#525659" }} />
        ) : (
          <Stack alignItems="center" justifyContent="center" gap={2} sx={{ height: "100%" }}><Bone h={420} w="min(520px, 80%)" r={6} /><Bone h={14} w={200} /></Stack>
        )}
      </Box>
      <Typography sx={{ mt: 1.5, textAlign: "center", fontSize: 12.5, color: fg.tertiary }}>Pages not showing on your phone? Tap “Open in new tab”.</Typography>
    </Box>
  );
}
