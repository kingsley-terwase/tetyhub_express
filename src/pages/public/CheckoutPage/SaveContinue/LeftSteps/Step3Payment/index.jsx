// @ts-nocheck
import StepShell from "../../../StepShell";
import { Box, Typography, Stack } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { alpha } from "@/config/brand";
import { ShieldCheckmark24Regular } from "@fluentui/react-icons";
import { rules, formatNaira } from "@/config/platform";
import { PAYMENT_METHODS, fadeUp } from "../../../data";
import Field from "../../../Field";
import InlineNote from "../../../InlineNote";

export default function Step3Payment({ bg, border, card, fg, main, payment, scheduleSaved, setCard, setPayment }) {
  return (
    <StepShell number={3} title="Payment method" complete={false} editing hideChange disabled={!scheduleSaved} border={border} fg={fg} main={main}>
      {scheduleSaved ? (
        <Box sx={{ pl: { xs: 0, sm: 4.4 }, minWidth: 0 }}>
          <Box sx={{ display: "flex", gap: 1.25, alignItems: "flex-start", p: 1.6, mb: 1.6, borderRadius: radiusTokens.sm ?? 8, backgroundColor: alpha(main.primary, 0.07), border: `1px solid ${alpha(main.primary, 0.2)}` }}>
            <ShieldCheckmark24Regular style={{ fontSize: 20, color: main.primary, flexShrink: 0, marginTop: 1 }} />
            <Typography sx={{ fontSize: 12.5, lineHeight: 1.6, color: fg.secondary }}>
              <strong style={{ color: "inherit" }}>Your money is protected.</strong> TetyHub holds your payment and only releases it after you confirm the job (or {rules.escrowAutoReleaseHours.default}h after completion with no issue). Bookings up to {formatNaira(rules.maxBookingValue)}. Always pay and chat on TetyHub — protection doesn't cover off-platform payments.
            </Typography>
          </Box>
          <Stack gap={1} sx={{ minWidth: 0 }}>
            {PAYMENT_METHODS.map((m) => (
              <Box
                key={m.key}
                onClick={() => setPayment(m.key)}
                sx={{ display: "flex", alignItems: "center", gap: 1.2, minWidth: 0, border: `1px solid ${payment === m.key ? main.primary : border.primary}`, backgroundColor: payment === m.key ? `${main.primary}0a` : "transparent", borderRadius: radiusTokens.sm ?? 8, px: 1.6, py: 1.2, minHeight: 44, cursor: "pointer", transition: "all 0.15s ease" }}
              >
                <Box sx={{ width: 18, height: 18, borderRadius: "50%", border: `2px solid ${payment === m.key ? main.primary : border.primary}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {payment === m.key && <Box sx={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: main.primary }} />}
                </Box>
                <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}>{m.label}</Typography>
                  <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>{m.hint}</Typography>
                </Stack>
              </Box>
            ))}
          </Stack>
    
          {payment === "card" && (
            <Box sx={{ mt: 1.6, animation: `${fadeUp} 0.3s ease-out both` }}>
              <Field label="Card number" value={card.number} onChange={(v) => setCard({ ...card, number: v })} placeholder="1234 5678 9012 3456" full {...{ border, fg }} />
              <Stack direction={{ xs: "column", sm: "row" }} gap={1.4} sx={{ mt: 1.4, minWidth: 0 }}>
                <Field label="Expiry" value={card.expiry} onChange={(v) => setCard({ ...card, expiry: v })} placeholder="MM/YY" {...{ border, fg }} />
                <Field label="CVV" value={card.cvv} onChange={(v) => setCard({ ...card, cvv: v })} placeholder="123" {...{ border, fg }} />
              </Stack>
              <InlineNote bg={bg} fg={fg}>
                You'll be redirected to Paystack's secure page to enter your card details and complete payment.
              </InlineNote>
            </Box>
          )}
          {payment === "transfer" && (
            <InlineNote bg={bg} fg={fg}>
              A one-time account number will be generated after you place the order — transfer the exact total and your booking confirms automatically.
            </InlineNote>
          )}
          {payment === "ussd" && (
            <InlineNote bg={bg} fg={fg}>
              You'll get a USSD code to dial from your registered bank phone number after placing the order.
            </InlineNote>
          )}
          {payment === "on_completion" && (
            <InlineNote bg={bg} fg={fg}>
              Pay the provider directly once the job is done. Only available for providers who've opted in.
            </InlineNote>
          )}
        </Box>
      ) : (
        <Typography sx={{ fontSize: 12.5, color: fg.tertiary, pl: { xs: 0, sm: 4.4 } }}>
          Finish the previous steps to choose a payment method.
        </Typography>
      )}
    </StepShell>
  );
}
