// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { spacingTokens, typefaces } from "@/lib/theme";
import ProductListingCard from "../../ProductListingCard";

export default function YouMayAlso({ fg, relatedRaw }) {
  return (
    relatedRaw.length > 0 && (
      <Box sx={{ px: { xs: spacingTokens.md, md: spacingTokens.xl }, pb: 10 }}>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 18,
            fontWeight: 800,
            color: fg.primary,
            mb: 2,
          }}
        >
          You may also like
        </Typography>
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
          {relatedRaw.map((p) => (
            <ProductListingCard key={p.id} product={p} />
          ))}
        </Box>
      </Box>
    )
  );
}
