// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import DeliveryReturns from "../DeliveryReturns";
import ShareRow from "../ShareRow";
import { PAYMENT_METHODS } from "../data";
import { typefaces, radiusTokens } from "@/lib/theme";
import { ShieldCheckmark24Regular, ArrowRepeatAll24Regular } from "@fluentui/react-icons";
import ProductSummaryCard from "../ProductSummaryCard";

export default function BuyExtraBlock({ PRODUCT, bg, border, fg, main, rawProduct }) {
  return (
    <Stack gap={1.2}>
      <DeliveryReturns border={border} fg={fg} main={main} bg={bg} />
    
      <ShareRow productName={PRODUCT.name} fg={fg} border={border} bg={bg} />
    
      <Stack direction="row" gap={0.8} flexWrap="wrap">
        {PAYMENT_METHODS.map((method) => (
          <Box
            key={method}
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 10.5,
              fontWeight: 600,
              color: fg.tertiary,
              border: `1px solid ${border.primary}`,
              borderRadius: radiusTokens.sm,
              px: 0.9,
              py: 0.3,
            }}
          >
            {method}
          </Box>
        ))}
      </Stack>
    
      <Stack direction="row" gap={2.5} flexWrap="wrap" sx={{ mt: 0.5 }}>
        <Stack direction="row" alignItems="center" gap={0.5}>
          <ShieldCheckmark24Regular
            style={{ fontSize: 15, color: fg.tertiary }}
          />
          <Typography
            sx={{ fontFamily: typefaces.primary, fontSize: 11, color: fg.tertiary }}
          >
            Secure payment
          </Typography>
        </Stack>
        <Stack direction="row" alignItems="center" gap={0.5}>
          <ArrowRepeatAll24Regular
            style={{ fontSize: 15, color: fg.tertiary }}
          />
          <Typography
            sx={{ fontFamily: typefaces.primary, fontSize: 11, color: fg.tertiary }}
          >
            7-day returns
          </Typography>
        </Stack>
      </Stack>
    
      <Box sx={{ borderTop: `1px solid ${border.primary}`, mt: 0.5, pt: 1.5 }}>
        <ProductSummaryCard
          product={rawProduct}
          fg={fg}
          border={border}
          main={main}
          bg={bg}
        />
      </Box>
    </Stack>
  );
}
