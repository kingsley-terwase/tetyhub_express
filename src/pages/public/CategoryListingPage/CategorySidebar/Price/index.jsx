// @ts-nocheck
import { Box, Slider, Stack, TextField, Typography } from "@mui/material";
import SectionLabel from "../SectionLabel";
import { typefaces } from "@/lib/theme";

export default function Price({ border, fg, handleApplyPrice, main, priceRange, setPriceRange }) {
  return (
    <Box sx={{ borderTop: `1px solid ${border.primary}`, pt: 2.5 }}>
      <SectionLabel action="Apply" onAction={handleApplyPrice}>
        PRICE (₦)
      </SectionLabel>
      <Slider
        value={priceRange}
        onChange={(_, v) => setPriceRange(v)}
        min={0}
        max={13088243}
        sx={{
          color: main.primary,
          height: 4,
          "& .MuiSlider-thumb": {
            width: 16,
            height: 16,
            backgroundColor: main.primary,
            boxShadow: "none",
          },
          "& .MuiSlider-rail": { opacity: 0.25 },
        }}
      />
      <Stack direction="row" alignItems="center" gap={1} sx={{ mt: 1 }}>
        <TextField
          size="small"
          value={priceRange[0]}
          onChange={(e) =>
            setPriceRange([Number(e.target.value) || 0, priceRange[1]])
          }
          sx={{
            "& .MuiOutlinedInput-input": {
              fontFamily: typefaces.primary,
              fontSize: 12.5,
              py: 0.7,
            },
          }}
        />
        <Typography sx={{ color: fg.tertiary, fontSize: 13 }}>-</Typography>
        <TextField
          size="small"
          value={priceRange[1]}
          onChange={(e) =>
            setPriceRange([priceRange[0], Number(e.target.value) || 0])
          }
          sx={{
            "& .MuiOutlinedInput-input": {
              fontFamily: typefaces.primary,
              fontSize: 12.5,
              py: 0.7,
            },
          }}
        />
      </Stack>
    </Box>
  );
}
