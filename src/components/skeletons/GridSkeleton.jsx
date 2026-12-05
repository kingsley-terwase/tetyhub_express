import { Box } from "@mui/material";
import ProductCardSkeleton from "./ProductCardSkeleton";
import ServiceCardSkeleton from "./ServiceCardSkeleton";
import BookCardSkeleton from "./BookCardSkeleton";

/** A responsive grid of card skeletons. kind: "product" | "service" | "book". */
export default function GridSkeleton({ kind = "product", count = 8, columns }) {
  const Card = { service: ServiceCardSkeleton, book: BookCardSkeleton }[kind] || ProductCardSkeleton;
  const cols = columns ?? (kind === "book" ? { xs: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(4, 1fr)", xl: "repeat(5, 1fr)" } : kind === "service" ? { xs: "1fr", sm: "1fr 1fr", xl: "repeat(3, 1fr)" } : { xs: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(4, 1fr)" });
  return (
    <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: cols }}>
      {Array.from({ length: count }).map((_, i) => <Card key={i} />)}
    </Box>
  );
}
