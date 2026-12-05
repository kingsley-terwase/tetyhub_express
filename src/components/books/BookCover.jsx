import { Box } from "@mui/material";
import { makeCover } from "@/services/books/cover";

/** A book cover with a spine highlight. Uses the uploaded cover, or a generated one. */
export default function BookCover({ book, ratio = "2 / 3", sx, className }) {
  const src = book.coverUrl || makeCover(book);
  return (
    <Box className={className} sx={{ position: "relative", aspectRatio: ratio, overflow: "hidden", borderRadius: "4px 10px 10px 4px", backgroundColor: "#e9edf3", boxShadow: "0 18px 30px -16px rgba(11,27,51,.55)", "&::after": { content: '""', position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(90deg, rgba(0,0,0,.28) 0, rgba(255,255,255,.18) 3%, rgba(0,0,0,.06) 6%, transparent 12%)" }, ...sx }}>
      <Box component="img" src={src} alt={`Cover of ${book.title}`} draggable={false} sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
    </Box>
  );
}
