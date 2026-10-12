// @ts-nocheck
import { Button } from "@mui/material";
import { typefaces, radiusTokens } from "@/lib/theme";

export default function ViewCart({ handleCart, main }) {
  return (
    <Button
      onClick={handleCart}
      fullWidth
      variant="outlined"
      sx={{
        borderColor: main.primary,
        color: main.primary,
        textTransform: "none",
        fontFamily: typefaces.primary,
        fontWeight: 700,
        borderRadius: radiusTokens.md,
        py: { xs: 1, md: 1.3 },
      }}
    >
      View Cart
    </Button>
  );
}
