import { useState } from "react";
import { Box, Slider, Stack, Typography } from "@mui/material";
import { useColor } from "@/contexts/color";
import { alpha } from "@/config/brand";
import { formatNaira, rules, splitBooking } from "@/config/platform";
import { palette, radius, shadowColors, typefaces } from "@/lib/theme";

/** "What will I take home?" slider driven by the commission rules in platform.js. */
export default function EarningsCalculator() {
  const { bg, fg, border, theme } = useColor();
  const [price, setPrice] = useState(25000);
  const m = splitBooking(price);
  return (
    <Box sx={{ p: { xs: 3, md: 4 }, borderRadius: radius[10], backgroundColor: bg.tertiary, border: `1px solid ${border.primary}`, boxShadow: shadowColors[theme].lg }}>
      <Typography sx={{ fontSize: 12, fontWeight: 900, letterSpacing: ".08em", color: fg.tertiary }}>EARNINGS CALCULATOR</Typography>
      <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mt: 2 }}>
        <Typography sx={{ color: fg.secondary }}>Your price</Typography>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 28 }}>{formatNaira(price)}</Typography>
      </Stack>
      <Slider value={price} min={5000} max={rules.maxBookingValue} step={1000} onChange={(_, v) => setPrice(v)} aria-label="Price" sx={{ color: palette.accent }} />
      <Stack gap={1.5} sx={{ mt: 2, pt: 2.5, borderTop: `1px dashed ${border.primary}` }}>
        <Stack direction="row" justifyContent="space-between"><Typography sx={{ color: fg.secondary }}>TetyHub commission ({rules.serviceCommission.default}%)</Typography><Typography sx={{ fontWeight: 700, color: fg.secondary }}>− {formatNaira(m.commission)}</Typography></Stack>
        <Stack key={price} direction="row" justifyContent="space-between" alignItems="center" sx={{ p: 2, borderRadius: radius[6], backgroundColor: alpha(palette.success, 0.1) }}>
          <Typography sx={{ fontWeight: 800 }}>You receive</Typography>
          <Typography className="th-pop" sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 26, color: palette.success }}>{formatNaira(m.providerPayout)}</Typography>
        </Stack>
      </Stack>
      <Typography sx={{ mt: 2, fontSize: 12.5, color: fg.tertiary }}>Commission range {rules.serviceCommission.min}–{rules.serviceCommission.max}%. Bookings capped at {formatNaira(rules.maxBookingValue)}.</Typography>
    </Box>
  );
}
