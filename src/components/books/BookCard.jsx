import { Box, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useColor } from "@/contexts/color";
import { paths } from "@/lib/slug";
import { palette, radius, shadowColors, typefaces } from "@/lib/theme";
import Stars from "../market/Stars";
import BookCover from "./BookCover";
import PriceTag from "./PriceTag";

/** Book tile for the shop, the library and related shelves. `cta` swaps the price for an action label. */
export default function BookCard({ book, cta, to }) {
  const navigate = useNavigate();
  const { bg, fg, border, theme } = useColor();
  const open = () => navigate(to || paths.book(book));
  return (
    <Box onClick={open} className="th-lift th-zoom" role="link" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && open()}
      sx={{ cursor: "pointer", overflow: "hidden", borderRadius: radius[6], backgroundColor: bg.tertiary, border: `1px solid ${border.secondary}`, "&:hover": { boxShadow: shadowColors[theme].lg, "& .th-read": { backgroundColor: palette.accent, color: "#fff" } } }}>
      <Box sx={{ position: "relative", p: 2.2, pb: 1.5, background: `linear-gradient(160deg, ${palette.primary}14, ${palette.accent}1f)` }}>
        <BookCover book={book} sx={{ mx: "auto", maxWidth: 190 }} />
        {!book.price && <Box sx={{ position: "absolute", top: 12, left: 12, px: 1.1, py: 0.3, borderRadius: radius.full, fontSize: 11.5, fontWeight: 800, color: "#fff", backgroundColor: palette.success }}>FREE</Box>}
      </Box>
      <Stack gap={0.6} sx={{ p: 1.75, pt: 1.25 }}>
        <Typography sx={{ fontSize: 11.5, fontWeight: 800, letterSpacing: ".04em", textTransform: "uppercase", color: palette.accent }}>{book.category}</Typography>
        <Typography sx={{ minHeight: 42, fontFamily: typefaces.display, fontWeight: 800, fontSize: 15.5, lineHeight: 1.3, color: fg.primary, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{book.title}</Typography>
        <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: fg.secondary }}>by {book.author}</Typography>
        {book.ratingCount > 0 && <Stars value={book.rating} count={book.ratingCount} />}
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ pt: 1, mt: 0.5, borderTop: `1px solid ${border.secondary}` }}>
          <PriceTag price={book.price} color={fg.primary} />
          <Box className="th-read" sx={{ px: 1.6, py: 0.7, borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, fontSize: 12.5, color: palette.primary, border: `1.5px solid ${palette.accent}`, transition: "all .25s" }}>{cta || (book.price ? "View" : "Read free")}</Box>
        </Stack>
      </Stack>
    </Box>
  );
}
