import { Box, Stack, Typography } from "@mui/material";
import { CheckmarkCircle24Filled, Clock24Regular, ShieldCheckmark24Filled } from "@fluentui/react-icons";
import { Meter, PageHeader, Panel, PanelSkeleton, Pill } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { alpha } from "@/config/brand";
import { rules, verificationSteps } from "@/config/platform";
import { useVendorVerification } from "@/Hooks/vendor";
import { gradients, palette, radius, typefaces } from "@/lib/theme";

const STATUS = {
  verified: { label: "Verified provider", tone: "success" },
  in_review: { label: "In review", tone: "warning" },
  action_needed: { label: "Action needed", tone: "danger" },
};

export default function VerificationPage() {
  const { data, loading } = useVendorVerification();
  const { fg, border } = useColor();
  if (loading || !data) return <Box sx={{ maxWidth: 900, mx: "auto" }}><PanelSkeleton height={460} /></Box>;

  const byId = Object.fromEntries(data.steps.map((s) => [s.id, s]));
  const done = verificationSteps.filter((s) => byId[s.id]?.status === "done").length;
  const st = STATUS[data.status];

  return (
    <Box sx={{ maxWidth: 900, mx: "auto" }}>
      <PageHeader eyebrow="Account" title="Verification" subtitle="Every provider on TetyHub is checked by a real person. It's what lets buyers pay you with confidence." />

      <Box sx={{ mb: 3, p: { xs: 3, md: 4 }, borderRadius: radius[10], background: gradients.brand, color: "#fff" }}>
        <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ sm: "center" }} justifyContent="space-between" gap={2}>
          <Stack direction="row" gap={2} alignItems="center">
            <Box sx={{ width: 56, height: 56, borderRadius: radius[6], display: "grid", placeItems: "center", color: palette.primaryDark, backgroundColor: palette.accent }}>
              <ShieldCheckmark24Filled style={{ fontSize: 30 }} />
            </Box>
            <Box>
              <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 22, letterSpacing: "-0.02em" }}>{st.label}</Typography>
              <Typography sx={{ fontSize: 14, color: "rgba(255,255,255,0.8)" }}>{done} of {verificationSteps.length} checks complete</Typography>
            </Box>
          </Stack>
          <Box sx={{ width: { xs: "100%", sm: 220 } }}>
            <Box sx={{ height: 8, borderRadius: radius.full, backgroundColor: "rgba(255,255,255,0.2)" }}>
              <Box sx={{ height: "100%", width: `${(done / verificationSteps.length) * 100}%`, borderRadius: radius.full, backgroundColor: palette.accent }} />
            </Box>
          </Box>
        </Stack>
      </Box>

      <Panel title="Your checks" padded={false}>
        <Stack>
          {verificationSteps.map((step, i) => {
            const s = byId[step.id];
            const ok = s?.status === "done";
            return (
              <Stack key={step.id} direction="row" gap={2} alignItems="center" sx={{ px: 2.5, py: 2, borderTop: i === 0 ? "none" : `1px solid ${border.secondary}` }}>
                <Box sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: "50%", display: "grid", placeItems: "center", color: ok ? palette.success : palette.warning, backgroundColor: alpha(ok ? palette.success : palette.warning, 0.12) }}>
                  {ok ? <CheckmarkCircle24Filled style={{ fontSize: 24 }} /> : <Clock24Regular style={{ fontSize: 24 }} />}
                </Box>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 15.5 }}>{step.title}</Typography>
                  <Typography sx={{ fontSize: 13.5, color: fg.secondary }}>{s?.note ?? step.detail}</Typography>
                </Box>
                <Pill tone={ok ? "success" : "warning"}>{ok ? "Done" : "Pending"}</Pill>
              </Stack>
            );
          })}
        </Stack>
      </Panel>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 2.5, mt: 3 }}>
        <Panel title="Keep your standing">
          <Stack gap={2}>
            <Box>
              <Stack direction="row" justifyContent="space-between"><Typography sx={{ fontSize: 13.5, color: fg.secondary }}>Strikes</Typography><Typography sx={{ fontSize: 13.5, fontWeight: 700 }}>{data.strikes ?? 0} of {rules.strikes.suspendAt}</Typography></Stack>
              <Box sx={{ mt: 0.75 }}><Meter value={data.strikes ?? 0} max={rules.strikes.suspendAt} target={rules.strikes.suspendAt - 1} higherIsBetter={false} /></Box>
            </Box>
            <Typography sx={{ fontSize: 13.5, color: fg.secondary, lineHeight: 1.65 }}>
              No-shows, taking payment off-platform and repeated disputes earn strikes. {rules.strikes.suspendAt} strikes mean suspension.
            </Typography>
          </Stack>
        </Panel>
        <Panel title="Need to change something?">
          <Typography sx={{ fontSize: 13.5, color: fg.secondary, lineHeight: 1.65 }}>
            Changing your bank account or ID triggers a new review, and payouts pause until it passes. Contact support from the Seller Settings page.
          </Typography>
        </Panel>
      </Box>
    </Box>
  );
}
