// @ts-nocheck
import { Box, Stack, Radio, Typography } from "@mui/material";
import SectionLabel from "../SectionLabel";
import { DISCOUNTS } from "../data";
import { typefaces } from "@/lib/theme";

export default function DiscountPercentage({ border, discount, fg, handleSelectDiscount, radioSx }) {
  return (
    <Box sx={{ borderTop: `1px solid ${border.primary}`, pt: 2.5 }}>
      <SectionLabel>DISCOUNT PERCENTAGE</SectionLabel>
      <Stack gap={0.8}>
        {DISCOUNTS.map((d) => (
          <Stack
            key={d}
            direction="row"
            alignItems="center"
            gap={0.8}
            onClick={() => handleSelectDiscount(d)}
            sx={{ cursor: "pointer" }}
          >
            <Radio size="small" checked={discount === d} sx={radioSx} />
            <Typography
              sx={{
                fontFamily: typefaces.primary,
                fontSize: 13,
                color: fg.secondary,
              }}
            >
              {d}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
