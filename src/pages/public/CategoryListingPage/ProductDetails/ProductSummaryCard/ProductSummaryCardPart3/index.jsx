// @ts-nocheck
import { Button, CircularProgress } from "@mui/material";
import { typefaces, radiusTokens } from "@/lib/theme";

export default function ProductSummaryCardPart3({ handleAddToCart, loading, main, outOfStock }) {
  return (
    <Button
      variant="contained"
      onClick={handleAddToCart}
      disabled={loading || outOfStock}
      sx={{
        backgroundColor: main.primary,
        textTransform: "none",
        fontFamily: typefaces.primary,
        fontWeight: 700,
        fontSize: 13,
        borderRadius: radiusTokens.md,
        px: 3,
        py: 1,
        minWidth: 120,
      }}
    >
      {loading ? (
        <CircularProgress size={16} sx={{ color: "#fff" }} />
      ) : outOfStock ? (
        "Out of Stock"
      ) : (
        "Add to Cart"
      )}
    </Button>
  );
}
