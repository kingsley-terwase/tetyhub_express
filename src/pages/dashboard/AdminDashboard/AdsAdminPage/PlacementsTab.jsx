import { Box, Stack, Typography } from "@mui/material";
import { Panel, Pill, SwitchField } from "@/components/dashboard";
import PlacementWireframe from "@/components/ads/PlacementWireframe";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { notification } from "@/lib/notification";
import { radius } from "@/lib/theme";
import { FORMATS } from "@/services/ads/placements";
import { compact } from "@/services/ads/status";
import { useAdActions, useAdPlacements, useAdSettings } from "@/Hooks/ads";

const Num = ({ label, value, onChange, prefix, disabled, w = 110 }) => {
  const { fg, border, bg } = useColor();
  return (
    <Box>
      <Typography sx={{ fontSize: 12, fontWeight: 700, color: fg.tertiary, mb: 0.4 }}>{label}</Typography>
      <Stack direction="row" alignItems="center" sx={{ width: w, px: 1, borderRadius: radius[3], border: `1px solid ${border.primary}`, backgroundColor: bg.secondary, opacity: disabled ? 0.5 : 1 }}>
        {prefix && <span style={{ color: fg.tertiary, marginRight: 4 }}>{prefix}</span>}
        <Box component="input" type="number" min={0} value={value} disabled={disabled} onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))} sx={{ width: "100%", border: 0, outline: 0, background: "transparent", py: 0.9, fontFamily: "inherit", fontSize: 14, fontWeight: 700, color: fg.primary }} />
      </Stack>
    </Box>
  );
};

export default function PlacementsTab() {
  const { bg, fg, border } = useColor();
  const spots = useAdPlacements();
  const s = useAdSettings();
  const { updatePlacement, updateSettings } = useAdActions();
  const tier = (i, patch) => updateSettings({ discounts: s.discounts.map((t, n) => (n === i ? { ...t, ...patch } : t)) });

  return (
    <Stack gap={2.5}>
      <Panel title="Placements and pricing" subtitle="Changes apply instantly to the vendor booking screen and to the live site.">
        <Box sx={{ display: "grid", gap: 2 }}>
          {spots.map((p) => (
            <Box key={p.id} sx={{ display: "grid", gap: 2, alignItems: "center", p: 1.75, borderRadius: radius[6], border: `1px solid ${border.primary}`, backgroundColor: bg.tertiary, opacity: p.enabled ? 1 : 0.6, gridTemplateColumns: { xs: "1fr", md: "130px 1fr auto" } }}>
              <PlacementWireframe wire={p.wire} box={p.box} height={72} />
              <Box sx={{ minWidth: 0 }}>
                <Stack direction="row" gap={1} alignItems="center" flexWrap="wrap"><Typography sx={{ fontWeight: 800, color: fg.primary }}>{p.name}</Typography><Pill tone="primary">{FORMATS[p.format].label}</Pill>{p.houseOnly && <Pill tone="accent">TetyHub only</Pill>}</Stack>
                <Typography sx={{ fontSize: 13, color: fg.secondary, mt: 0.25 }}>{p.page} · {FORMATS[p.format].size} · ~{compact(p.reach)} views/day</Typography>
              </Box>
              <Stack direction="row" gap={1.5} alignItems="flex-end" flexWrap="wrap">
                <Num label="Price per day" prefix="₦" value={p.pricePerDay} disabled={p.houseOnly} w={130} onChange={(v) => updatePlacement(p.id, { pricePerDay: v })} />
                <Num label="Slots" value={p.slots} w={80} onChange={(v) => updatePlacement(p.id, { slots: Math.max(1, v) })} />
                <Box sx={{ pb: 0.25 }}><SwitchField label="" checked={p.enabled} onChange={(v) => { updatePlacement(p.id, { enabled: v }); notification.success(`${p.name} ${v ? "turned on" : "turned off"}`); }} /></Box>
              </Stack>
            </Box>
          ))}
        </Box>
      </Panel>
      <Panel title="Discounts and tax" subtitle="Longer campaigns earn a discount. VAT is added at checkout.">
        <Stack direction="row" gap={2.5} flexWrap="wrap" alignItems="flex-end">
          {s.discounts.map((t, i) => (<Stack key={i} direction="row" gap={1.5}><Num label="From (days)" value={t.days} w={100} onChange={(v) => tier(i, { days: v })} /><Num label="Discount %" value={t.pct} w={100} onChange={(v) => tier(i, { pct: Math.min(90, v) })} /></Stack>))}
          <Num label="VAT %" value={s.vatPct} w={100} onChange={(v) => updateSettings({ vatPct: v })} />
          <Typography sx={{ fontSize: 13, color: fg.tertiary, pb: 1 }}>Example: {formatNaira(30000 * 14)} for 14 days drops by {s.discounts.find((t) => t.days === 14)?.pct ?? 0}%.</Typography>
        </Stack>
      </Panel>
    </Stack>
  );
}
