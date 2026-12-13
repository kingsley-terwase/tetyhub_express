import { Box, Stack, Typography } from "@mui/material";
import { Panel, SwitchField } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { formatDate } from "@/lib/format";
import { palette, radius, typefaces } from "@/lib/theme";
import { useAdCredits, useAdQuote } from "@/Hooks/ads";
import { endIso, startIso } from "./lib";

const Row = ({ k, v, strong, tone }) => {
  const { fg } = useColor();
  return <Stack direction="row" justifyContent="space-between" gap={2} sx={{ py: 0.6, fontSize: strong ? 17 : 14, fontWeight: strong ? 900 : 500, color: tone ?? fg.primary }}><span>{k}</span><span>{v}</span></Stack>;
};

export default function StepReview({ form, set, admin }) {
  const { bg, fg, border } = useColor();
  const q = useAdQuote(form.placements, form.days);
  const credits = useAdCredits();
  const short = credits < q.total;
  const methods = [["credits", "Ad credits", `Balance ${formatNaira(credits)}`], ["card", "Card or bank transfer", "Pay securely with Paystack"]];

  return (
    <Stack gap={2.5}>
      <Panel title={admin ? "Review and publish" : "Review and pay"} subtitle={`${formatDate(startIso(form.start))} to ${formatDate(endIso(form.start, form.days))} · ${form.days} days`}>
        {q.lines.map((l) => <Row key={l.id} k={`${l.name} (${formatNaira(l.perDay)} × ${form.days} days)`} v={admin ? "Included" : formatNaira(l.amount)} />)}
        {!admin && (
          <>
            {q.discount > 0 && <Row k={`Length discount (${q.discountPct}%)`} v={`− ${formatNaira(q.discount)}`} tone={palette.success} />}
            <Row k="VAT" v={formatNaira(q.vat)} />
            <Box sx={{ borderTop: `1px solid ${border.primary}`, mt: 1, pt: 1 }}><Row strong k="Total" v={<span style={{ fontFamily: typefaces.display }}>{formatNaira(q.total)}</span>} /></Box>
          </>
        )}
      </Panel>
      {!admin && (
        <Panel title="How would you like to pay?">
          <Box sx={{ display: "grid", gap: 1.5, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
            {methods.map(([id, label, hint]) => (
              <Box key={id} component="button" type="button" onClick={() => set({ method: id })} aria-pressed={form.method === id} sx={{ p: 1.75, textAlign: "left", cursor: "pointer", fontFamily: "inherit", borderRadius: radius[6], color: fg.primary, backgroundColor: bg.tertiary, border: `2px solid ${form.method === id ? palette.primary : border.primary}` }}>
                <Typography sx={{ fontWeight: 800 }}>{label}</Typography>
                <Typography sx={{ fontSize: 13, color: id === "credits" && short ? palette.danger : fg.tertiary }}>{id === "credits" && short ? `${hint} · not enough for this total` : hint}</Typography>
              </Box>
            ))}
          </Box>
        </Panel>
      )}
      <SwitchField label={admin ? "I have checked this against the ad policy" : "I agree to TetyHub's ad policy"} hint={admin ? "House campaigns go live immediately and are free." : "No misleading claims, no restricted products. Ads are reviewed by a person, usually within 24 hours."} checked={form.agree} onChange={(v) => set({ agree: v })} />
    </Stack>
  );
}
