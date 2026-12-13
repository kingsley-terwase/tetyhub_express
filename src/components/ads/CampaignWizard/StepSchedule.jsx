import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { FieldInput, Panel, Pill } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { formatDate } from "@/lib/format";
import { palette, radius, typefaces } from "@/lib/theme";
import { useAdQuote, useAdSettings } from "@/Hooks/ads";
import { compact } from "@/services/ads/status";
import { dateStr, endIso, startIso } from "./lib";

export default function StepSchedule({ form, set }) {
  const { bg, fg, border } = useColor();
  const s = useAdSettings();
  const [todayStr] = useState(() => dateStr(Date.now()));
  const q = useAdQuote(form.placements, form.days);
  const presets = [3, 7, 14, 30].filter((d) => d >= s.minDays && d <= s.maxDays);
  const tier = (d) => [...s.discounts].sort((a, b) => b.days - a.days).find((t) => d >= t.days)?.pct ?? 0;
  const bad = form.days < s.minDays || form.days > s.maxDays;

  return (
    <Panel title="When should it run?" subtitle={`Campaigns run for ${s.minDays} to ${s.maxDays} days. Longer runs are cheaper per day.`}>
      <Stack gap={2.5}>
        <Box sx={{ maxWidth: 260 }}><FieldInput type="date" label="Start date" value={form.start} onChange={(v) => set({ start: v })} inputProps={{ min: todayStr }} /></Box>
        <Box>
          <Typography sx={{ mb: 0.75, fontSize: 13, fontWeight: 600, color: fg.primary }}>How long?</Typography>
          <Box sx={{ display: "grid", gap: 1.5, gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(4, 1fr)" } }}>
            {presets.map((d) => {
              const on = form.days === d;
              return (
                <Box key={d} component="button" type="button" onClick={() => set({ days: d })} aria-pressed={on} sx={{ p: 1.75, cursor: "pointer", textAlign: "left", borderRadius: radius[6], fontFamily: "inherit", color: fg.primary, backgroundColor: bg.tertiary, border: `2px solid ${on ? palette.primary : border.primary}` }}>
                  <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 22 }}>{d}<Typography component="span" sx={{ fontSize: 13, fontWeight: 700 }}> days</Typography></Typography>
                  {tier(d) ? <Pill tone="success">Save {tier(d)}%</Pill> : <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>Standard rate</Typography>}
                </Box>
              );
            })}
          </Box>
        </Box>
        <Box sx={{ maxWidth: 260 }}><FieldInput type="number" label="Or a custom number of days" value={form.days} onChange={(v) => set({ days: Math.round(Number(v)) || 0 })} error={bad ? `Choose ${s.minDays} to ${s.maxDays} days` : ""} /></Box>
        {!bad && (
          <Box sx={{ p: 2, borderRadius: radius[6], backgroundColor: bg.secondary, border: `1px solid ${border.secondary}` }}>
            <Typography sx={{ fontSize: 14, color: fg.primary }}>Runs <b>{formatDate(startIso(form.start))}</b> to <b>{formatDate(endIso(form.start, form.days))}</b></Typography>
            <Typography sx={{ fontSize: 13.5, color: fg.secondary, mt: 0.5 }}>About <b>{compact(q.reach)}</b> views across {form.placements.length} placement{form.placements.length === 1 ? "" : "s"} · {formatNaira(q.perDay)} per day before discounts</Typography>
          </Box>
        )}
      </Stack>
    </Panel>
  );
}
