import { Box } from "@mui/material";
import { BookOpen24Regular, CheckmarkCircle24Regular, Eye24Regular, Money24Regular } from "@fluentui/react-icons";
import { StatCard, money } from "../SellerUi";
import { StatSkeleton } from "@/components/skeletons";

/** Headline numbers for the author's catalogue. */
export default function BookStats({ books, loading, colors }) {
  const { fg, bg, border, main } = colors;
  const grid = { display: "grid", gap: 1.6, gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, mb: 2.4 };
  if (loading) return <Box sx={grid}>{[0, 1, 2, 3].map((i) => <StatSkeleton key={i} height={104} />)}</Box>;
  const live = books.filter((b) => b.status === "published").length;
  const reads = books.reduce((s, b) => s + b.reads, 0);
  const sales = books.reduce((s, b) => s + b.sales * b.price, 0);
  const items = [
    { icon: BookOpen24Regular, label: "Total books", value: books.length },
    { icon: CheckmarkCircle24Regular, label: "Published", value: live },
    { icon: Eye24Regular, label: "Total reads", value: reads.toLocaleString("en-NG") },
    { icon: Money24Regular, label: "Sales value", value: money(sales) },
  ];
  return (
    <Box sx={grid}>
      {items.map((i) => <StatCard key={i.label} {...i} fg={fg} bg={bg} border={border} accent={main.primary} />)}
    </Box>
  );
}
