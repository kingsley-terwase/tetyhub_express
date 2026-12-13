import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Checkmark16Filled } from "@fluentui/react-icons";
import { Pill, PillTabs } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { palette, radius, typefaces } from "@/lib/theme";
import { FORMATS, PLACEMENT_GROUPS } from "@/services/ads/placements";
import { compact } from "@/services/ads/status";
import { useAdPlacements, useSlotUsage } from "@/Hooks/ads";
import PlacementWireframe from "../PlacementWireframe";

export default function StepPlacements({ form, set, admin }) {
  const { bg, fg, border } = useColor();
  const placements = useAdPlacements({ forVendors: !admin }).filter((p) => p.enabled || admin);
  const used = useSlotUsage();
  const [group, setGroup] = useState("all");
  const shown = placements.filter((p) => group === "all" || p.group === group);
  const toggle = (id) => set({ placements: form.placements.includes(id) ? form.placements.filter((x) => x !== id) : [...form.placements, id] });
  const tabs = PLACEMENT_GROUPS.filter((g) => g.id === "all" || placements.some((p) => p.group === g.id));

  return (
    <Stack gap={2.5}>
      <Box>
        <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 18, color: fg.primary }}>Where should your ad appear?</Typography>
        <Typography sx={{ fontSize: 14, color: fg.secondary }}>Pick one spot or bundle several. The orange block on each diagram shows exactly where it sits on the page.</Typography>
      </Box>
      <PillTabs tabs={tabs} value={group} onChange={setGroup} />
      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", xl: "repeat(3, 1fr)" } }}>
        {shown.map((p) => {
          const on = form.placements.includes(p.id);
          const taken = used[p.id] ?? 0;
          const full = !admin && taken >= p.slots;
          return (
            <Box key={p.id} component="button" type="button" disabled={full} onClick={() => toggle(p.id)} aria-pressed={on}
              sx={{ position: "relative", textAlign: "left", p: 1.75, cursor: full ? "not-allowed" : "pointer", opacity: full ? 0.55 : 1, borderRadius: radius[8], fontFamily: "inherit", color: fg.primary, backgroundColor: bg.tertiary, border: `2px solid ${on ? palette.primary : border.primary}`, boxShadow: on ? `0 12px 28px -18px ${palette.primary}` : "none", transition: "all .2s ease", "&:hover:not(:disabled)": { borderColor: palette.primary } }}>
              {on && <Box sx={{ position: "absolute", top: 10, right: 10, zIndex: 2, width: 24, height: 24, borderRadius: "50%", display: "grid", placeItems: "center", color: "#fff", backgroundColor: palette.primary }}><Checkmark16Filled /></Box>}
              <PlacementWireframe wire={p.wire} box={p.box} />
              <Typography sx={{ mt: 1.25, fontWeight: 800, fontSize: 15 }}>{p.name}</Typography>
              <Typography sx={{ fontSize: 12.5, color: fg.secondary, minHeight: 34, lineHeight: 1.4 }}>{p.tagline}</Typography>
              <Stack direction="row" gap={0.75} flexWrap="wrap" sx={{ mt: 1 }}>
                <Pill tone="primary">{FORMATS[p.format].label}</Pill>
                <Pill tone={full ? "danger" : taken ? "warning" : "success"}>{full ? "Fully booked" : `${taken} of ${p.slots} slots taken`}</Pill>
              </Stack>
              <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mt: 1.25 }}>
                <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, fontSize: 18 }}>{p.pricePerDay ? formatNaira(p.pricePerDay) : "Free"}<Typography component="span" sx={{ fontSize: 12, fontWeight: 600, color: fg.tertiary }}> / day</Typography></Typography>
                <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>~{compact(p.reach)} views/day</Typography>
              </Stack>
            </Box>
          );
        })}
      </Box>
    </Stack>
  );
}
