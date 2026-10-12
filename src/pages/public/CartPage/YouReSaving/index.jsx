// @ts-nocheck
import { Box } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import RightOrderSummary from "./RightOrderSummary";
import LeftCartItems from "./LeftCartItems";

export default function YouReSaving({ applyPromo, bg, border, discount, fg, goToCheckout, grouped, itemCount, loading, main, moveToCart, moveToSaved, pendingId, promo, promoError, promoInput, removeItem, removeSaved, saved, savingsTotal, setPromoInput, setQty, shippingFee, subtotal, total }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "7.2fr 4.8fr" },
        gap: spacingTokens.xl,
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        py: { xs: 2, md: 3 },
        maxWidth: 1240,
        mx: "auto",
      }}
    >
      {/* ---------------- LEFT: cart items ---------------- */}
      <LeftCartItems bg={bg} border={border} fg={fg} grouped={grouped} main={main} moveToCart={moveToCart} moveToSaved={moveToSaved} pendingId={pendingId} removeItem={removeItem} removeSaved={removeSaved} saved={saved} savingsTotal={savingsTotal} setQty={setQty} />
    
      {/* ---------------- RIGHT: order summary ---------------- */}
      <RightOrderSummary applyPromo={applyPromo} border={border} discount={discount} fg={fg} goToCheckout={goToCheckout} itemCount={itemCount} loading={loading} main={main} promo={promo} promoError={promoError} promoInput={promoInput} setPromoInput={setPromoInput} shippingFee={shippingFee} subtotal={subtotal} total={total} />
    </Box>
  );
}
