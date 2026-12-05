import { Box, InputBase, Stack } from "@mui/material";
import { Library24Regular, Search24Regular, ArrowUpload24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { PageHero } from "@/components/marketing";
import { BOOK_CATEGORIES } from "@/services/books/constants";
import { palette, radius, typefaces } from "@/lib/theme";

const CTA = { display: "flex", alignItems: "center", gap: 0.75, px: 2.25, height: 46, cursor: "pointer", borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, fontSize: 14, transition: "transform .2s", "&:hover": { transform: "translateY(-3px)" } };

/** Animated hero: live search, category chips and the two main actions (publish / library). */
export default function BooksHero({ query, onQuery, category, onCategory }) {
  const navigate = useNavigate();
  return (
    <PageHero eyebrow="TetyHub Books" title="Read great stories," accent="publish your own." subtitle="Discover books from independent authors, build your library, or upload your PDF and start selling today.">
      <Stack alignItems="center" gap={3}>
        <Box sx={{ display: "flex", alignItems: "center", width: "100%", maxWidth: 640, height: 56, px: 2, borderRadius: radius.full, backgroundColor: "#fff", boxShadow: "0 24px 50px -20px rgba(0,0,0,.6)" }}>
          <Search24Regular style={{ fontSize: 24, color: palette.primary }} />
          <InputBase value={query} onChange={(e) => onQuery(e.target.value)} placeholder="Search by title, author or topic" inputProps={{ "aria-label": "Search books" }} sx={{ flexGrow: 1, ml: 1.5, fontSize: 16, color: "#0B1B33" }} />
        </Box>
        <Stack direction="row" gap={1.5} flexWrap="wrap" justifyContent="center">
          <Box component="button" type="button" onClick={() => navigate("/dashboard/seller/books/new")} sx={{ ...CTA, border: 0, color: "#0B1B33", backgroundColor: palette.accent }}><ArrowUpload24Regular style={{ fontSize: 20 }} />Publish your book</Box>
          <Box component="button" type="button" onClick={() => navigate("/library")} sx={{ ...CTA, color: "#fff", backgroundColor: "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.28)" }}><Library24Regular style={{ fontSize: 20 }} />My library</Box>
        </Stack>
        <Box className="th-hide-scroll" sx={{ display: "flex", gap: 1, maxWidth: "100%", overflowX: "auto", pb: 0.5 }}>
          {["all", ...BOOK_CATEGORIES].map((c) => {
            const on = c === category;
            return (
              <Box key={c} component="button" type="button" onClick={() => onCategory(c)}
                sx={{ flexShrink: 0, px: 1.75, py: 0.9, cursor: "pointer", borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, fontSize: 13.5, color: on ? "#0B1B33" : "#fff", backgroundColor: on ? palette.accent : "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.28)", transition: "all .2s", "&:hover": { transform: "translateY(-3px)" } }}>
                {c === "all" ? "All books" : c}
              </Box>
            );
          })}
        </Box>
      </Stack>
    </PageHero>
  );
}
