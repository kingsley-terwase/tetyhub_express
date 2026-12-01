import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { ActionButton, InfoList, PageHeader, Panel, PanelSkeleton, Pill, SelectInput } from "@/components/dashboard";
import FormModal from "@/components/feature/FormModal";
import ConfirmActionModal from "@/components/feature/ConfirmActionModal";
import { useSubscription, useSubscriptionActions } from "@/Hooks/vendorAccount";
import { useColor } from "@/contexts/color";
import { formatDate } from "@/lib/format";
import { statusLabel, toneFor } from "@/lib/statusTone";
import { alpha } from "@/config/brand";
import { palette } from "@/lib/theme";
import PlanCard from "./PlanCard";

const RENEWAL = [{ value: "automatic", label: "Automatic — renew every month" }, { value: "manual", label: "Manual — I'll renew myself" }];

/** Seller plan & billing. GET /vendor/subscriptions/me · POST …/trial · …/checkout (Paystack) · …/cancel */
export default function SubscriptionPage() {
  const { fg } = useColor();
  const { data, loading, error } = useSubscription();
  const { trial, checkout, cancel } = useSubscriptionActions();
  const [upgrade, setUpgrade] = useState(null);
  const [renewal, setRenewal] = useState("automatic");
  const [confirmCancel, setConfirmCancel] = useState(false);

  if (loading) return <Box sx={{ maxWidth: 980, mx: "auto" }}><PanelSkeleton height={420} /></Box>;
  if (error || !data) return <Box sx={{ maxWidth: 980, mx: "auto" }}><Panel><Typography sx={{ color: fg.secondary }}>{error ?? "We couldn't load your plan."}</Typography></Panel></Box>;

  const sub = data.subscription;
  const active = data.effectivePlan?.plan;
  const trialUsed = Boolean(sub?.trial_used);
  const paid = sub && sub.plan !== "FREE" && !/cancel|expired/.test(String(sub.status));

  const pay = async () => {
    const res = await checkout.run({ plan: upgrade, renewalMode: renewal });
    const url = res?.result?.authorization_url;
    if (url) window.location.href = url; // hosted Paystack page
  };

  return (
    <Box sx={{ maxWidth: 980, mx: "auto" }}>
      <PageHeader eyebrow="Account" title="Plan & billing" subtitle="Choose the plan that fits how you sell. Upgrade or cancel any time." />
      <Stack gap={2.5}>
        {sub && (
          <Panel title="Your subscription" action={<Pill tone={toneFor(sub.status)} dot>{statusLabel(sub.status)}</Pill>}>
            <InfoList items={[
              { label: "Plan", value: statusLabel(String(sub.plan).toLowerCase()) },
              { label: sub.status === "trialing" ? "Trial ends" : "Current period ends", value: formatDate(sub.current_period_end) },
              { label: "Grace period ends", value: sub.grace_ends_at && formatDate(sub.grace_ends_at) },
              { label: "Next plan", value: sub.pending_plan && statusLabel(String(sub.pending_plan).toLowerCase()) },
            ]} />
            {sub.cancel_at_period_end && <Box sx={{ mt: 2, p: 1.5, borderRadius: 2, backgroundColor: alpha(palette.warning, 0.1), fontSize: 14, color: fg.primary }}>Your plan won't renew. You'll keep your benefits until {formatDate(sub.current_period_end)}.</Box>}
            {paid && !sub.cancel_at_period_end && <Stack direction="row" sx={{ mt: 2 }}><ActionButton variant="danger" size="sm" onClick={() => setConfirmCancel(true)}>Cancel subscription</ActionButton></Stack>}
          </Panel>
        )}
        <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", md: `repeat(${Math.min(data.plans.length, 3)}, 1fr)` } }}>
          {data.plans.map((p) => (
            <PlanCard key={p.plan} plan={p} current={p.plan === active} action={
              p.plan === active ? null : p.plan === "FREE" ? <Typography sx={{ fontSize: 13, color: fg.tertiary }}>Cancel your paid plan to return to Free.</Typography> : (
                <Stack gap={1}>
                  {!trialUsed && <ActionButton variant="accent" disabled={trial.busy} onClick={() => trial.run()} sx={{ width: "100%" }}>{trial.busy ? "Starting…" : "Start 14-day free trial"}</ActionButton>}
                  <ActionButton onClick={() => setUpgrade(p.plan)} sx={{ width: "100%" }}>Upgrade to {statusLabel(String(p.plan).toLowerCase())}</ActionButton>
                </Stack>
              )} />
          ))}
        </Box>
      </Stack>
      <FormModal open={Boolean(upgrade)} onClose={() => setUpgrade(null)} onSubmit={pay} busy={checkout.busy} title={`Upgrade to ${statusLabel(String(upgrade ?? "").toLowerCase())}`} caption="You'll be taken to Paystack to complete payment securely." submitLabel="Continue to payment">
        <SelectInput label="Renewal" value={renewal} onChange={setRenewal} options={RENEWAL} />
      </FormModal>
      <ConfirmActionModal open={confirmCancel} onClose={() => setConfirmCancel(false)} busy={cancel.busy} tone="danger" title="Cancel your subscription?" confirmLabel="Yes, cancel" description={`You'll keep your plan until ${formatDate(sub?.current_period_end)}, then move to the Free plan.`} onConfirm={async () => { if (await cancel.run()) setConfirmCancel(false); }} />
    </Box>
  );
}
