import { useNavigate } from "react-router-dom";
import { Box, Stack, Typography } from "@mui/material";
import { BuildingBank24Regular, LockClosed24Regular } from "@fluentui/react-icons";
import { ActionButton, Panel, PanelSkeleton, timeUntil } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { alpha } from "@/config/brand";
import { formatNaira, rules } from "@/config/platform";
import { palette, radius, typefaces } from "@/lib/theme";

export default function PayoutCard({ data, loading }) {
  const navigate = useNavigate();
  const { fg, border } = useColor();
  if (loading) return <PanelSkeleton height={300} />;
  const w = data?.wallet;
  if (!w) return null;

  return (
    <Panel title="Payouts" subtitle={`Paid ${rules.payoutDelayHours.min}–${rules.payoutDelayHours.max}h after funds are released`} sx={{ height: "100%" }}>
      <Box sx={{ p: 2, borderRadius: radius[6], backgroundColor: alpha(palette.success, 0.1) }}>
        <Typography sx={{ fontSize: 12, fontWeight: 700, color: fg.tertiary, letterSpacing: "0.06em" }}>NEXT PAYOUT</Typography>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 28, letterSpacing: "-0.03em", color: palette.success }}>{formatNaira(w.nextPayout.amount)}</Typography>
        <Typography sx={{ fontSize: 13, color: fg.secondary }}>arrives {timeUntil(w.nextPayout.eta)}</Typography>
      </Box>

      <Stack gap={1.5} sx={{ mt: 2.5 }}>
        <Stack direction="row" gap={1.25} alignItems="center">
          <BuildingBank24Regular style={{ fontSize: 20, color: fg.tertiary }} />
          <Box>
            <Typography sx={{ fontSize: 13.5, fontWeight: 600 }}>{w.bank.bankName} ••{w.bank.last4}</Typography>
            <Typography sx={{ fontSize: 12, color: fg.tertiary }}>{w.bank.accountName}</Typography>
          </Box>
        </Stack>
        <Stack direction="row" gap={1.25} alignItems="center">
          <LockClosed24Regular style={{ fontSize: 20, color: fg.tertiary }} />
          <Typography sx={{ fontSize: 13.5 }}>
            <strong>{formatNaira(w.pendingEscrow)}</strong> <Box component="span" sx={{ color: fg.secondary }}>held in escrow</Box>
          </Typography>
        </Stack>
      </Stack>

      <ActionButton variant="outline" onClick={() => navigate("/dashboard/seller/wallet")} sx={{ mt: 2.5, width: "100%", borderColor: border.primary }}>
        Open wallet
      </ActionButton>
    </Panel>
  );
}
