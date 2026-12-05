import { useState } from "react";
import { Box, Stack } from "@mui/material";
import { BookOpen24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { useColor } from "@/contexts/color";
import { useBookStatus, useBooks, useRemoveBook } from "@/Hooks/books";
import { radiusTokens } from "@/lib/theme";
import { EmptyState, FilterChips, PageHeader, PrimaryButton, Toolbar } from "../SellerUi";
import BookRow from "./BookRow";
import { GRID } from "./grid";
import BookStats from "./BookStats";
import DeleteBookModal from "./DeleteBookModal";
import RowsSkeleton from "./RowsSkeleton";

export default function SellerBooksPage() {
  const colors = useColor();
  const { fg, bg, border, main } = colors;
  const navigate = useNavigate();
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [toDelete, setToDelete] = useState(null);
  const { data, isLoading } = useBooks({ scope: "mine", limit: 200 });
  const toggle = useBookStatus();
  const remove = useRemoveBook();
  const all = data?.data || [];
  const q = search.trim().toLowerCase();
  const rows = all.filter((b) => (tab === "all" || b.status === tab) && (!q || `${b.title} ${b.author}`.toLowerCase().includes(q)));
  const count = (s) => all.filter((b) => b.status === s).length;
  const publish = () => navigate("/dashboard/seller/books/new");
  const header = { display: { xs: "none", md: "grid" }, gridTemplateColumns: GRID, gap: 1.5, px: 2, py: 1.2, fontSize: 11.5, fontWeight: 800, letterSpacing: ".05em", textTransform: "uppercase", color: fg.tertiary };

  return (
    <Box>
      <PageHeader title="Books" subtitle="Publish your books on TetyHub and track how readers respond." fg={fg}
        action={<PrimaryButton main={main} icon={BookOpen24Regular} onClick={publish}>Publish a book</PrimaryButton>} />
      <BookStats books={all} loading={isLoading} colors={colors} />
      <Stack gap={1.4} sx={{ mb: 1.6 }}>
        <FilterChips active={tab} onChange={setTab} fg={fg} border={border} main={main}
          tabs={[{ key: "all", label: "All", count: all.length }, { key: "published", label: "Published", count: count("published") }, { key: "draft", label: "Drafts", count: count("draft") }]} />
        <Toolbar search={search} onSearch={setSearch} placeholder="Search your books" border={border} fg={fg} />
      </Stack>
      {isLoading ? <RowsSkeleton border={border} bg={bg} /> : rows.length === 0 ? (
        <EmptyState icon={BookOpen24Regular} fg={fg} border={border}
          title={all.length ? "No books match your filters" : "You haven’t published a book yet"}
          subtitle={all.length ? "Try another tab or search term." : "Upload a PDF, add a cover and price, and readers can find it right away."}
          action={!all.length && <PrimaryButton main={main} onClick={publish}>Upload your first book</PrimaryButton>} />
      ) : (
        <Box sx={{ border: `1px solid ${border.primary}`, borderRadius: radiusTokens.md, backgroundColor: bg.secondary, overflow: "hidden" }}>
          <Box sx={header}><span /><span>Book</span><span>Status</span><span>Price</span><span>Reads</span><span>Sales</span><span /></Box>
          {rows.map((b) => (
            <BookRow key={b.id} book={b} fg={fg} border={border} onDelete={setToDelete}
              onToggle={(x) => toggle.mutate({ id: x.id, status: x.status === "published" ? "draft" : "published" })} />
          ))}
        </Box>
      )}
      <DeleteBookModal book={toDelete} busy={remove.isPending} colors={colors} onClose={() => setToDelete(null)}
        onConfirm={() => remove.mutate(toDelete.id, { onSuccess: () => setToDelete(null) })} />
    </Box>
  );
}
