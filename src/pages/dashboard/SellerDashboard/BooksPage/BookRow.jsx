import { Box, Stack, Typography } from "@mui/material";
import { ArrowUpload24Regular, Delete24Regular, Edit24Regular, Eye24Regular, EyeOff24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { BookCover } from "@/components/books";
import { formatNaira } from "@/config/platform";
import { paths } from "@/lib/slug";
import { radiusTokens } from "@/lib/theme";
import { Pill } from "../SellerUi";
import { GRID } from "./grid";

function Act({ icon, label, onClick, fg, border, danger }) {
  const Icon = icon;
  return (
    <Box component="button" type="button" title={label} aria-label={label} onClick={onClick}
      sx={{ width: 34, height: 34, display: "grid", placeItems: "center", cursor: "pointer", borderRadius: radiusTokens.sm ?? 8, border: `1px solid ${border.primary}`, backgroundColor: "transparent", color: danger ? "#d92d20" : fg.secondary, "&:hover": { backgroundColor: `${danger ? "#d92d20" : fg.secondary}14` } }}>
      <Icon style={{ fontSize: 17 }} />
    </Box>
  );
}

/** One book in the author's list: cover, title, price, status, sales and quick actions. */
export default function BookRow({ book, fg, border, onToggle, onDelete }) {
  const navigate = useNavigate();
  const live = book.status === "published";
  const text = { fontSize: 13.5, color: fg.secondary, display: { xs: "none", md: "block" } };
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: GRID, alignItems: "center", gap: 1.5, px: 2, py: 1.5, borderTop: `1px solid ${border.primary}` }}>
      <Box onClick={() => navigate(paths.book(book))} sx={{ cursor: "pointer" }}><BookCover book={book} sx={{ boxShadow: "0 4px 10px -4px rgba(0,0,0,.4)" }} /></Box>
      <Stack gap={0.3} sx={{ minWidth: 0 }}>
        <Typography noWrap sx={{ fontWeight: 800, fontSize: 14.5, color: fg.primary }}>{book.title}</Typography>
        <Typography noWrap sx={{ fontSize: 12.5, color: fg.tertiary }}>{book.category} · {book.pages ? `${book.pages} pages` : "PDF"}</Typography>
        <Stack direction="row" gap={0.8} sx={{ display: { xs: "flex", md: "none" }, mt: 0.4 }}><Pill label={live ? "Published" : "Draft"} tone={live ? "success" : "warning"} /><Pill label={book.price ? formatNaira(book.price) : "Free"} /></Stack>
      </Stack>
      <Box sx={{ display: { xs: "none", md: "block" } }}><Pill label={live ? "Published" : "Draft"} tone={live ? "success" : "warning"} /></Box>
      <Typography sx={{ ...text, fontWeight: 700, color: fg.primary }}>{book.price ? formatNaira(book.price) : "Free"}</Typography>
      <Typography sx={text}>{Number(book.reads).toLocaleString("en-NG")} reads</Typography>
      <Typography sx={text}>{Number(book.sales).toLocaleString("en-NG")} sold</Typography>
      <Stack direction="row" gap={0.7} justifyContent="flex-end" flexWrap="wrap" sx={{ gridColumn: { xs: "1 / -1", md: "auto" } }}>
        <Act icon={Edit24Regular} label="Edit" onClick={() => navigate(`/dashboard/seller/books/${book.id}/edit`)} fg={fg} border={border} />
        <Act icon={live ? EyeOff24Regular : ArrowUpload24Regular} label={live ? "Unpublish" : "Publish"} onClick={() => onToggle(book)} fg={fg} border={border} />
        <Act icon={Eye24Regular} label="View" onClick={() => navigate(paths.book(book))} fg={fg} border={border} />
        <Act icon={Delete24Regular} label="Delete" onClick={() => onDelete(book)} fg={fg} border={border} danger />
      </Stack>
    </Box>
  );
}
