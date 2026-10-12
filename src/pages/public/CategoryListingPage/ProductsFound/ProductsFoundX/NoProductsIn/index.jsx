// @ts-nocheck
import { Stack, CircularProgress, Typography, Box } from "@mui/material";
import { typefaces, spacingTokens } from "@/lib/theme";
import ProductListingCard from "../../../ProductListingCard";
import Pagination from "../../../Pagination";

export default function NoProductsIn({ activeCategory, fg, loading, main, page, products, setPage, totalPages }) {
  return (
    loading ? (
      <Stack alignItems="center" sx={{ py: 8 }}>
        <CircularProgress size={28} sx={{ color: main.primary }} />
      </Stack>
    ) : products.length === 0 ? (
      <Stack alignItems="center" gap={1} sx={{ py: 8 }}>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 16,
            fontWeight: 700,
            color: fg.primary,
          }}
        >
          No products in {activeCategory?.name || "this category"} yet
        </Typography>
        <Typography
          sx={{ fontFamily: typefaces.primary, fontSize: 13, color: fg.tertiary }}
        >
          Try another category from the sidebar.
        </Typography>
      </Stack>
    ) : (
      <>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(1, 1fr)",
              sm: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: spacingTokens.md,
          }}
        >
          {products.map((product) => (
            <ProductListingCard key={product.id} product={product} />
          ))}
        </Box>
    
        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={setPage}
        />
      </>
    )
  );
}
