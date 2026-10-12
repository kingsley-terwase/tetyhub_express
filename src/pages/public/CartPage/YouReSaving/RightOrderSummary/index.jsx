// @ts-nocheck
import { Box } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import TrustStrip from "./TrustStrip";
import OrderSummary from "./OrderSummary";

export default function RightOrderSummary({ applyPromo, border, discount, fg, goToCheckout, itemCount, loading, main, promo, promoError, promoInput, setPromoInput, shippingFee, subtotal, total }) {
  return (
    <Box
      sx={{
        position: { xs: "static", md: "sticky" },
        top: spacingTokens.lg,
        alignSelf: "flex-start",
      }}
    >
      <OrderSummary applyPromo={applyPromo} border={border} discount={discount} fg={fg} goToCheckout={goToCheckout} itemCount={itemCount} loading={loading} main={main} promo={promo} promoError={promoError} promoInput={promoInput} setPromoInput={setPromoInput} shippingFee={shippingFee} subtotal={subtotal} total={total} />
    
      {/* trust strip */}
      <TrustStrip border={border} fg={fg} main={main} />
    </Box>
  );
}
