import { Box } from "@mui/material";
import { ProductCard, Rail, SectionBar } from "@/components/market";
import { Reveal } from "@/components/brand";

/** A titled horizontal shelf of product cards. */
export default function ProductShelf({ title, subtitle, products, to = "/categories" }) {
  if (!products.length) return null;
  return (
    <Reveal>
      <Box>
        <SectionBar title={title} subtitle={subtitle} to={to} />
        <Rail>{products.map((p) => <ProductCard key={p.id} product={p} width={200} />)}</Rail>
      </Box>
    </Reveal>
  );
}
