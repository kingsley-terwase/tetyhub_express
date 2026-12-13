import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { ArrowReset20Regular, Open20Regular } from "@fluentui/react-icons";
import { ActionButton, FieldInput, Panel, SelectInput, SwitchField } from "@/components/dashboard";
import { ConfirmActionModal } from "@/components/feature";
import { useColor } from "@/contexts/color";
import { notification } from "@/lib/notification";
import { useAdActions, useAdSettings } from "@/Hooks/ads";

const FREQ = [{ value: "visit", label: "Every time the page loads" }, { value: "session", label: "Once per browser session" }, { value: "daily", label: "Once a day per visitor" }];

export default function SettingsTab() {
  const { fg } = useColor();
  const s = useAdSettings();
  const { updateSettings, resetDemo } = useAdActions();
  const [reset, setReset] = useState(false);
  const modal = (patch) => updateSettings({ modal: { ...s.modal, ...patch } });
  return (
    <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" }, alignItems: "start" }}>
      <Panel title="Landing popup" subtitle="The campaign window that greets visitors on the home page.">
        <Stack gap={2}>
          <SwitchField label="Show the popup" hint="Turn off to pause it for everyone" checked={s.modal.enabled} onChange={(v) => modal({ enabled: v })} />
          <SelectInput label="How often does a visitor see it?" value={s.modal.frequency} onChange={(v) => modal({ frequency: v })} options={FREQ} />
          <FieldInput label="Delay before it opens (milliseconds)" type="number" value={s.modal.delayMs} onChange={(v) => modal({ delayMs: Math.max(0, Number(v) || 0) })} helper="700 feels instant without being jarring" />
          <ActionButton variant="outline" icon={Open20Regular} onClick={() => window.open("/", "_blank")} sx={{ alignSelf: "flex-start" }}>Open the landing page</ActionButton>
        </Stack>
      </Panel>
      <Panel title="Review and rotation">
        <Stack gap={2}>
          <SwitchField label="Auto-approve paid campaigns" hint="Skips the review queue. Not recommended while ads are new." checked={s.autoApprove} onChange={(v) => updateSettings({ autoApprove: v })} />
          <SwitchField label="Fill empty spots with TetyHub campaigns" hint="Keeps every spot looking alive when no seller has booked it" checked={s.houseFallback} onChange={(v) => updateSettings({ houseFallback: v })} />
          <FieldInput label="Rotate ads every (milliseconds)" type="number" value={s.rotationMs} onChange={(v) => updateSettings({ rotationMs: Math.max(2000, Number(v) || 6500) })} />
          <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "1fr 1fr" }}>
            <FieldInput label="Shortest campaign (days)" type="number" value={s.minDays} onChange={(v) => updateSettings({ minDays: Math.max(1, Number(v) || 1) })} />
            <FieldInput label="Longest campaign (days)" type="number" value={s.maxDays} onChange={(v) => updateSettings({ maxDays: Math.max(s.minDays, Number(v) || 60) })} />
          </Box>
        </Stack>
      </Panel>
      <Panel title="Ad policy" subtitle="Creatives containing these phrases get flagged for sellers and reviewers.">
        <FieldInput multiline rows={4} label="Restricted phrases (comma separated)" value={s.banned.join(", ")} onChange={(v) => updateSettings({ banned: v.split(",").map((x) => x.trim()).filter(Boolean) })} />
      </Panel>
      <Panel title="Demo data" subtitle="This screen runs on sample data until the API is connected.">
        <Typography sx={{ fontSize: 14, color: fg.secondary, mb: 2 }}>Reset puts every campaign, price and setting back to how it was at the start of the demo.</Typography>
        <ActionButton variant="danger" icon={ArrowReset20Regular} onClick={() => setReset(true)}>Reset demo data</ActionButton>
      </Panel>
      <ConfirmActionModal open={reset} onClose={() => setReset(false)} tone="danger" title="Reset all ad demo data?" confirmLabel="Reset" description="Campaigns you created and edits to pricing or settings will be replaced with the original sample data." onConfirm={() => { resetDemo(); setReset(false); notification.success("Demo data reset"); }} />
    </Box>
  );
}
