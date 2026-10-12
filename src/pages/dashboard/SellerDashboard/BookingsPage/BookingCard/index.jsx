import { useNavigate } from "react-router-dom";
import { useColor } from "@/contexts/color";
import { BOOKING_STATUS } from "@/lib/vendorStatus";
import { Box, Stack, Typography } from "@mui/material";
import { radius, typefaces, palette } from "@/lib/theme";
import { Pill, formatWhen, ActionButton, timeUntil } from "@/components/dashboard";
import { Clock24Regular, Location24Regular, LockClosed24Regular } from "@fluentui/react-icons";
import { formatNaira, rules } from "@/config/platform";

function BookingCard({ b, onAction, busy }) {
  const navigate = useNavigate();
  const { fg, border, bg } = useColor();
  const st = BOOKING_STATUS[b.status];

  return (
    <Box sx={{ p: 2.5, borderRadius: radius[8], border: `1px solid ${border.primary}`, backgroundColor: bg.tertiary }}>
      <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" gap={2.5}>
        <Box sx={{ minWidth: 0 }}>
          <Stack direction="row" alignItems="center" gap={1} flexWrap="wrap">
            <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.tertiary, letterSpacing: "0.04em" }}>{b.ref}</Typography>
            <Pill tone={st.tone} dot>{st.label}</Pill>
          </Stack>
          <Typography sx={{ mt: 0.75, fontFamily: typefaces.display, fontWeight: 700, fontSize: 17, color: fg.primary }}>{b.service}</Typography>
          <Typography sx={{ fontSize: 14, color: fg.secondary }}>{b.packageName} package · {b.customer}</Typography>
          <Stack direction="row" gap={2.5} flexWrap="wrap" sx={{ mt: 1.25, color: fg.tertiary }}>
            <Stack direction="row" alignItems="center" gap={0.5}><Clock24Regular style={{ fontSize: 16 }} /><Typography sx={{ fontSize: 13 }}>{formatWhen(b.scheduledAt)}</Typography></Stack>
            <Stack direction="row" alignItems="center" gap={0.5}><Location24Regular style={{ fontSize: 16 }} /><Typography sx={{ fontSize: 13 }}>{b.area}</Typography></Stack>
          </Stack>
          {b.note && <Typography sx={{ mt: 1.5, fontSize: 13.5, color: fg.secondary, lineHeight: 1.6, p: 1.5, borderRadius: radius[4], backgroundColor: bg.secondary }}>{b.note}</Typography>}
        </Box>

        <Stack sx={{ flexShrink: 0, minWidth: { md: 250 } }} gap={1.5}>
          <Box sx={{ p: 1.75, borderRadius: radius[6], backgroundColor: bg.secondary }}>
            <Stack direction="row" justifyContent="space-between"><Typography sx={{ fontSize: 13, color: fg.secondary }}>Buyer paid</Typography><Typography sx={{ fontSize: 13, fontWeight: 600 }}>{formatNaira(b.price)}</Typography></Stack>
            <Stack direction="row" justifyContent="space-between"><Typography sx={{ fontSize: 13, color: fg.secondary }}>Commission ({rules.serviceCommission.default}%)</Typography><Typography sx={{ fontSize: 13, fontWeight: 600, color: fg.secondary }}>− {formatNaira(b.commission)}</Typography></Stack>
            <Stack direction="row" justifyContent="space-between" sx={{ mt: 0.75, pt: 0.75, borderTop: `1px dashed ${border.primary}` }}><Typography sx={{ fontSize: 14, fontWeight: 700 }}>You earn</Typography><Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 16, color: palette.success }}>{formatNaira(b.providerPayout)}</Typography></Stack>
          </Box>

          {b.status === "requested" && (
            <>
              <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>Reply within {b.respondWithinHours}h or this request expires.</Typography>
              <Stack direction="row" gap={1}>
                <ActionButton variant="outline" disabled={busy} onClick={() => onAction(b, "decline")} sx={{ flex: 1 }}>Decline</ActionButton>
                <ActionButton disabled={busy} onClick={() => onAction(b, "accept")} sx={{ flex: 1 }}>Accept</ActionButton>
              </Stack>
            </>
          )}
          {b.status === "confirmed" && <ActionButton disabled={busy} onClick={() => onAction(b, "start")}>Start job</ActionButton>}
          {b.status === "in_progress" && <ActionButton variant="accent" disabled={busy} onClick={() => onAction(b, "complete")}>Mark complete</ActionButton>}
          {b.status === "awaiting_release" && (
            <Stack direction="row" gap={1} alignItems="flex-start" sx={{ color: fg.secondary }}>
              <LockClosed24Regular style={{ fontSize: 18, flexShrink: 0, marginTop: 1 }} />
              <Typography sx={{ fontSize: 13, lineHeight: 1.5 }}>Funds auto-release {timeUntil(new Date(Date.now() + b.releaseInHours * 3600000).toISOString())} unless the buyer raises an issue.</Typography>
            </Stack>
          )}
          {b.status === "disputed" && <ActionButton variant="danger" onClick={() => navigate("/dashboard/seller/disputes")}>Respond to dispute</ActionButton>}
          {b.status === "completed" && b.rating && <Typography sx={{ fontSize: 13, color: fg.secondary }}>Buyer rated this job {"★".repeat(b.rating)}</Typography>}
        </Stack>
      </Stack>
    </Box>
  );
}

export default BookingCard;
