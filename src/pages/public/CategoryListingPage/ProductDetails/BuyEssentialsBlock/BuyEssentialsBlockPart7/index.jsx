// @ts-nocheck
import { Stack, Button, CircularProgress } from "@mui/material";
import { Cart24Regular } from "@fluentui/react-icons";
import { typefaces, radiusTokens } from "@/lib/theme";

export default function BuyEssentialsBlockPart7({ PRODUCT, addingToCart, handleAddToCart, main }) {
  return (
    <Stack direction="row" gap={1.2} sx={{ mt: 0.5 }}>
      <Button
        onClick={handleAddToCart}
        disabled={
          addingToCart || (PRODUCT.trackInventory && PRODUCT.stockCount <= 0)
        }
        fullWidth
        variant="contained"
        startIcon={
          addingToCart ? (
            <CircularProgress size={16} sx={{ color: "#fff" }} />
          ) : (
            <Cart24Regular />
          )
        }
        sx={{
          backgroundColor: main.primary,
          color: "#fff",
          textTransform: "none",
          fontFamily: typefaces.primary,
          fontWeight: 700,
          borderRadius: radiusTokens.md,
          py: { xs: 1.4, md: 2 },
        }}
      >
        {PRODUCT.trackInventory && PRODUCT.stockCount <= 0
          ? "Out of Stock"
          : "Add to Cart"}
      </Button>
    </Stack>
  );
}
