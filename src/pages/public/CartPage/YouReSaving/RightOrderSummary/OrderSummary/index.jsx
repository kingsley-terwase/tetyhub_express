// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { radiusTokens, spacingTokens, typefaces } from "@/lib/theme";

import ProceedToCheckout from "./ProceedToCheckout";
import Total from "./Total";
import Shipping from "./Shipping";
import Applied from "./Applied";
import PromoCode from "./PromoCode";

export default function OrderSummary({ applyPromo, border, discount, fg, goToCheckout, itemCount, loading, main, promo, promoError, promoInput, setPromoInput, shippingFee, subtotal, total }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: spacingTokens.md,
        mb: spacingTokens.md,
      }}
    >
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 15.5,
          fontWeight: 800,
          color: fg.primary,
          mb: 2,
        }}
      >
        Order summary
      </Typography>
    
      {/* promo code */}
      <PromoCode applyPromo={applyPromo} border={border} fg={fg} main={main} promoError={promoError} promoInput={promoInput} setPromoInput={setPromoInput} />
      <Applied main={main} promo={promo} promoError={promoError} />
    
      <Shipping discount={discount} fg={fg} itemCount={itemCount} main={main} shippingFee={shippingFee} subtotal={subtotal} />
    
      <Total border={border} fg={fg} total={total} />
    
      <ProceedToCheckout goToCheckout={goToCheckout} loading={loading} main={main} />
    
      <Typography
        sx={{ fontSize: 11.5, color: fg.tertiary, textAlign: "center", mt: 1.4 }}
      >
        Payments are held securely until your booking is confirmed complete.
      </Typography>
    </Box>
  );
}
