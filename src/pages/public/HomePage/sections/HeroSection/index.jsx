import { Box } from "@mui/material";
import Carousel from "./Carousel";
import CategorySidebar from "./CategorySidebar";
import SideTiles from "./SideTiles";

export default function HeroSection({ categories }) {
  return (
    <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", lg: "250px 1fr", xl: "250px 1fr 270px" } }}>
      <CategorySidebar categories={categories} />
      <Carousel />
      <SideTiles />
    </Box>
  );
}
