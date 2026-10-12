import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Checkmark24Filled, Clock24Regular, LockClosed24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { formatNaira, rules, splitBooking } from "@/config/platform";
import { useAuthStore } from "@/store/auth";
import { useNotification } from "@/contexts/notification";
import { useColor } from "@/contexts/color";
import { alpha } from "@/config/brand";
import { palette, radius, shadowColors, typefaces } from "@/lib/theme";

/** Sticky booking panel: pick a package, a date, and send the request. */
export default function BookingCard({ service }) {
  const navigate = useNavigate();
  const { bg, fg, border, theme } = useColor();
  const { success } = useNotification();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [idx, setIdx] = useState(0);
  const [date, setDate] = useState("");
  const pkg = service.packages[idx];
  const money = splitBooking(pkg.price);

  const book = () => {
    if (!isAuthenticated) return navigate("/login");
    // TODO(api): POST the booking request once the bookings endpoint is available.
    success(`Booking request sent to ${service.providerName}. They reply within ${rules.bookingResponseHours} hours.`);
    return undefined;
  };

  return (
    <Box sx={{ p: 3, borderRadius: radius[8], backgroundColor: bg.tertiary, border: `1px solid ${border.primary}`, boxShadow: shadowColors[theme].lg }}>
      <Stack direction="row" gap={0.75} sx={{ p: 0.5, mb: 2.5, borderRadius: radius.full, backgroundColor: bg.secondary }}>
        {service.packages.map((p, i) => (
          <Box key={p.name} component="button" type="button" onClick={() => setIdx(i)} sx={{ flex: 1, py: 0.9, cursor: "pointer", border: 0, borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, fontSize: 13.5, color: i === idx ? "#fff" : fg.secondary, backgroundColor: i === idx ? palette.primary : "transparent", transition: "all .25s" }}>{p.name}</Box>
        ))}
      </Stack>
      <Box key={idx} className="th-slide-up">
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 34, letterSpacing: "-0.02em", color: fg.primary }}>{formatNaira(pkg.price)}</Typography>
        <Stack direction="row" alignItems="center" gap={0.75} sx={{ mb: 2, color: fg.secondary }}><Clock24Regular style={{ fontSize: 18 }} /><Typography sx={{ fontSize: 14 }}>{pkg.turnaround}</Typography></Stack>
        <Stack gap={1}>
          {pkg.features.map((f) => (
            <Stack key={f} direction="row" gap={1} alignItems="flex-start"><Checkmark24Filled style={{ fontSize: 16, marginTop: 3, color: palette.success }} /><Typography sx={{ fontSize: 14.5, color: fg.primary }}>{f}</Typography></Stack>
          ))}
        </Stack>
        {pkg.excludes.length > 0 && <Typography sx={{ mt: 2, fontSize: 13, color: fg.tertiary }}><strong>Not included:</strong> {pkg.excludes.join(", ")}</Typography>}
        {pkg.buyerProvides.length > 0 && <Typography sx={{ mt: 0.75, fontSize: 13, color: fg.tertiary }}><strong>You provide:</strong> {pkg.buyerProvides.join(", ")}</Typography>}
      </Box>
      <Box component="input" type="date" value={date} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setDate(e.target.value)} aria-label="Preferred date" sx={{ mt: 2.5, width: "100%", boxSizing: "border-box", px: 1.75, py: 1.2, fontFamily: typefaces.body, fontSize: 15, color: fg.primary, borderRadius: radius[5], backgroundColor: bg.secondary, border: `1px solid ${border.primary}`, outlineColor: palette.accent }} />
      <Stack sx={{ mt: 2, pt: 2, borderTop: `1px dashed ${border.primary}` }} gap={0.5}>
        <Stack direction="row" justifyContent="space-between"><Typography sx={{ fontSize: 13.5, color: fg.secondary }}>Service fee ({rules.buyerServiceFee.default}%)</Typography><Typography sx={{ fontSize: 13.5, fontWeight: 700 }}>{formatNaira(money.buyerFee)}</Typography></Stack>
        <Stack direction="row" justifyContent="space-between"><Typography sx={{ fontWeight: 800 }}>Total</Typography><Typography sx={{ fontFamily: typefaces.display, fontWeight: 900 }}>{formatNaira(money.buyerPays)}</Typography></Stack>
      </Stack>
      <Box component="button" type="button" onClick={book} className="th-pulse-ring" sx={{ mt: 2.5, width: "100%", py: 1.6, cursor: "pointer", border: 0, borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 900, fontSize: 16, color: "#fff", backgroundColor: palette.accent, transition: "transform .2s", "&:hover": { transform: "translateY(-3px)" } }}>Request booking</Box>
      <Stack direction="row" gap={1} alignItems="center" sx={{ mt: 2, p: 1.5, borderRadius: radius[5], backgroundColor: alpha(palette.success, 0.1) }}>
        <LockClosed24Regular style={{ fontSize: 20, color: palette.success }} />
        <Typography sx={{ fontSize: 12.5, lineHeight: 1.5, color: fg.secondary }}>Your payment is held safely and only released after you confirm the job.</Typography>
      </Stack>
    </Box>
  );
}
