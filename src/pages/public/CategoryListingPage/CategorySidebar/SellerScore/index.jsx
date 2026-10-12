// @ts-nocheck
import { Box, Stack, Radio, Typography } from "@mui/material";
import SectionLabel from "../SectionLabel";
import { typefaces } from "@/lib/theme";

export default function SellerScore({ border, fg, radioSx, sellerScore, setSellerScore }) {
  return (
    <Box sx={{ borderTop: `1px solid ${border.primary}`, pt: 2.5 }}>
      <SectionLabel action="Reset" onAction={() => setSellerScore("80")}>
        SELLER SCORE
      </SectionLabel>
      <Stack
        direction="row"
        alignItems="center"
        gap={0.8}
        onClick={() => setSellerScore("80")}
        sx={{ cursor: "pointer" }}
      >
        <Radio size="small" checked={sellerScore === "80"} sx={radioSx} />
        <Typography
          sx={{ fontFamily: typefaces.primary, fontSize: 13, color: fg.secondary }}
        >
          80% or more
        </Typography>
      </Stack>
    </Box>
  );
}
