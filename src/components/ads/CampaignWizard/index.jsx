import { useMemo, useState } from "react";
import { Box, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { ActionButton, PageHeader } from "@/components/dashboard";
import { useAdActions, useAdCredits, useAdQuote, useAdSettings } from "@/Hooks/ads";
import { useAuthStore } from "@/store/auth";
import { notification } from "@/lib/notification";
import { policyIssues } from "@/services/ads/status";
import SitePreview from "../SitePreview";
import Done from "./Done";
import LivePreview from "./LivePreview";
import PayModal from "./PayModal";
import Stepper from "./Stepper";
import StepCreative from "./StepCreative";
import StepPlacements from "./StepPlacements";
import StepReview from "./StepReview";
import StepSchedule from "./StepSchedule";
import { advertiserFor, endIso, initialForm, startIso } from "./lib";

const FULL = [{ id: "where", label: "Placements" }, { id: "design", label: "Creative" }, { id: "when", label: "Schedule" }, { id: "pay", label: "Review & pay" }];

/**
 * The campaign builder, shared by sellers (pays) and admins (house campaigns, free).
 * `existing` = edit a rejected/pending campaign: only the creative step is shown, then it is resubmitted.
 */
export default function CampaignWizard({ mode = "vendor", existing = null, backPath }) {
  const admin = mode === "admin";
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const actions = useAdActions();
  const settings = useAdSettings();
  const credits = useAdCredits();
  const [form, setForm] = useState(() => initialForm(existing));
  const [step, setStep] = useState(0);
  const [pay, setPay] = useState(false);
  const [done, setDone] = useState(null);
  const [preview, setPreview] = useState(false);
  const q = useAdQuote(form.placements, form.days);
  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const steps = existing ? [FULL[1]] : admin ? [...FULL.slice(0, 3), { id: "pay", label: "Publish" }] : FULL;
  const id = steps[step].id;
  const advertiser = existing?.advertiser ?? advertiserFor(user, admin);
  const endsAt = endIso(form.start, form.days);

  const valid = useMemo(() => {
    if (id === "where") return form.placements.length > 0;
    if (id === "design") return Boolean(form.name.trim() && form.creative.headline.trim()) && (admin || policyIssues(form.creative, settings.banned).length === 0);
    if (id === "when") return form.days >= settings.minDays && form.days <= settings.maxDays && form.start >= new Date().toISOString().slice(0, 10);
    return form.agree && (admin || form.method === "card" || credits >= q.total);
  }, [id, form, settings, admin, credits, q.total]);

  const finish = (method) => {
    if (existing) { actions.resubmit(existing.id, { name: form.name, creative: form.creative }); notification.success("Campaign resubmitted for review"); return navigate(backPath); }
    const c = actions.createCampaign({ house: admin, advertiser, name: form.name, placements: form.placements, creative: form.creative, startsAt: startIso(form.start), endsAt, paid: admin ? 0 : q.total, quote: q, method });
    setPay(false); setDone(c);
  };
  const next = () => (step < steps.length - 1 ? setStep(step + 1) : form.method === "card" && !admin ? setPay(true) : finish(admin ? "house" : "credits"));
  const last = step === steps.length - 1;

  if (done) return (<><Done campaign={done} admin={admin} onList={() => navigate(backPath)} onPreview={() => setPreview(true)} /><SitePreview open={preview} onClose={() => setPreview(false)} campaign={done} /></>);

  const body = { where: <StepPlacements form={form} set={set} admin={admin} />, design: <StepCreative form={form} set={set} admin={admin} />, when: <StepSchedule form={form} set={set} />, pay: <StepReview form={form} set={set} admin={admin} /> }[id];
  return (
    <Box sx={{ maxWidth: 1360, mx: "auto" }}>
      <PageHeader eyebrow={admin ? "Ads & campaigns" : "Advertising"} title={existing ? "Edit and resubmit" : admin ? "New house campaign" : "New campaign"} subtitle={existing ? existing.rejectReason || "Update your creative and send it back for review." : "Choose where it shows, design it, then pick your dates."} actions={<ActionButton variant="outline" onClick={() => navigate(backPath)}>Cancel</ActionButton>} />
      {!existing && <Stepper steps={steps} index={step} onGo={setStep} />}
      <Box sx={{ display: "grid", gap: 2.5, alignItems: "start", gridTemplateColumns: { xs: "1fr", lg: id === "where" ? "1fr" : "minmax(0, 1.15fr) minmax(0, 1fr)" } }}>
        <Box sx={{ minWidth: 0 }}>{body}</Box>
        {id !== "where" && <Box sx={{ position: { lg: "sticky" }, top: { lg: 96 } }}><LivePreview form={form} advertiser={advertiser} endsAt={endsAt} /></Box>}
      </Box>
      <Stack direction="row" justifyContent="space-between" sx={{ mt: 3 }}>
        <ActionButton variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</ActionButton>
        <ActionButton disabled={!valid} onClick={next}>{last ? (existing ? "Save and resubmit" : admin ? "Publish campaign" : form.method === "card" ? `Pay ₦${q.total.toLocaleString("en-NG")}` : `Pay ₦${q.total.toLocaleString("en-NG")} with credits`) : "Continue"}</ActionButton>
      </Stack>
      <PayModal open={pay} amount={q.total} onClose={() => setPay(false)} onPaid={() => finish("card")} />
    </Box>
  );
}
