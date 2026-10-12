import { useColor } from "@/contexts/color";
import { useVendorAction } from "@/Hooks/vendor";
import { useState } from "react";
import { formatNaira } from "@/config/platform";
import { vendorApi } from "@/services/vendorApi";
import { Dialog, Box, Typography, Stack } from "@mui/material";
import { typefaces, radius, palette } from "@/lib/theme";
import { alpha } from "@/config/brand";
import { BuildingBank24Regular } from "@fluentui/react-icons";
import { FieldInput, ActionButton } from "@/components/dashboard";

function WithdrawDialog({ wallet, onClose, onDone }) {
  const { fg } = useColor();
  const { run, busy } = useVendorAction();
  const [amount, setAmount] = useState(String(wallet.available));
  const n = Number(amount.replace(/[^0-9]/g, "")) || 0;
  const error = n <= 0 ? "Enter an amount" : n > wallet.available ? `You can withdraw up to ${formatNaira(wallet.available)}` : n < 1000 ? "Minimum withdrawal is ₦1,000" : "";

  const submit = async () => {
    const res = await run(() => vendorApi.requestPayout(n), `Payout of ${formatNaira(n)} requested`);
    if (res) onDone(n);
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <Box sx={{ p: 3 }}>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 21, letterSpacing: "-0.02em" }}>Withdraw to your bank</Typography>
        <Box sx={{ mt: 2, mb: 2.5, p: 1.75, borderRadius: radius[6], backgroundColor: alpha(palette.primary, 0.07) }}>
          <Stack direction="row" gap={1.25} alignItems="center">
            <BuildingBank24Regular style={{ fontSize: 22, color: palette.primary }} />
            <Box>
              <Typography sx={{ fontSize: 14, fontWeight: 700 }}>{wallet.bank.bankName} ••{wallet.bank.last4}</Typography>
              <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>{wallet.bank.accountName}</Typography>
            </Box>
          </Stack>
        </Box>
        <FieldInput label="Amount" prefix="₦" value={amount} onChange={setAmount} error={error} helper={`Available: ${formatNaira(wallet.available)}`} />
        <Typography sx={{ mt: 1.5, fontSize: 12.5, color: fg.tertiary, lineHeight: 1.55 }}>
          Payouts only go to the verified account that matches your ID name. Changing bank details triggers a fresh review.
        </Typography>
        <Stack direction="row" justifyContent="flex-end" gap={1.25} sx={{ mt: 3 }}>
          <ActionButton variant="outline" onClick={onClose}>Cancel</ActionButton>
          <ActionButton disabled={Boolean(error) || busy} onClick={submit}>{busy ? "Requesting…" : "Withdraw"}</ActionButton>
        </Stack>
      </Box>
    </Dialog>
  );
}

export default WithdrawDialog;
