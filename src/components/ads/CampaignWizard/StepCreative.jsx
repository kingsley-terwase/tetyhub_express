import { Box, Stack, Typography } from "@mui/material";
import { Sparkle24Regular, Warning20Filled } from "@fluentui/react-icons";
import { ActionButton, FieldInput, ImageField, Panel, SelectInput, SwitchField } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { useAdSettings } from "@/Hooks/ads";
import { useAuthStore } from "@/store/auth";
import { palette } from "@/lib/theme";
import { policyIssues } from "@/services/ads/status";
import { MotifPicker, ThemePicker } from "./Pickers";
import { CTA_OPTIONS, SAMPLES } from "./lib";

const DEST = [{ value: "/categories", label: "Browse all products" }, { value: "/services", label: "Services page" }, { value: "/books", label: "Books page" }, { value: "store", label: "My store page" }, { value: "custom", label: "A custom link" }];

export default function StepCreative({ form, set, admin }) {
  const { fg } = useColor();
  const { banned } = useAdSettings();
  const uid = useAuthStore((s) => s.user?.id);
  const c = form.creative;
  const up = (patch) => set({ creative: { ...c, ...patch } });
  const hasModal = form.placements.includes("home-modal");
  const dest = DEST.some((d) => d.value === c.href) ? c.href : c.href === `/store/${uid}` ? "store" : "custom";
  const issues = policyIssues(c, banned);
  const sample = () => { const n = SAMPLES.findIndex((s) => s.headline === c.headline); up(SAMPLES[(n + 1) % SAMPLES.length]); };

  return (
    <Panel title="Design your ad" subtitle="We turn this into every shape you picked." action={<ActionButton size="sm" variant="outline" icon={Sparkle24Regular} onClick={sample}>Try an example</ActionButton>}>
      <Stack gap={2.25}>
        <FieldInput label="Campaign name" helper="Only you see this" placeholder="e.g. December phone deals" value={form.name} onChange={(v) => set({ name: v })} />
        <Box sx={{ display: "grid", gap: 2.25, gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" } }}>
          <Stack gap={2}><ThemePicker value={c.theme} onChange={(theme) => up({ theme })} /></Stack>
          <MotifPicker value={c.motif} theme={c.theme} disabled={Boolean(c.image)} onChange={(motif) => up({ motif })} />
        </Box>
        <ImageField label="Or use your own product photo (optional)" value={c.image} onChange={(image) => up({ image })} size={72} helper="Shown in a framed card instead of the illustration" />
        {c.image && <ActionButton size="sm" variant="ghost" onClick={() => up({ image: null })} sx={{ alignSelf: "flex-start", mt: -1 }}>Remove photo</ActionButton>}
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "1fr 2fr" } }}>
          <FieldInput label="Sticker (optional)" placeholder="20% off" value={c.badge} onChange={(v) => up({ badge: v.slice(0, 18) })} />
          <FieldInput label="Headline" placeholder="Fresh prints, fair prices" value={c.headline} onChange={(v) => up({ headline: v.slice(0, 60) })} helper={`${c.headline.length}/60`} />
        </Box>
        <FieldInput label="Supporting line (optional)" multiline rows={2} value={c.body} onChange={(v) => up({ body: v.slice(0, 120) })} helper={`${c.body.length}/120 · shown on larger banners`} />
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
          <SelectInput label="Button text" value={c.cta} onChange={(v) => up({ cta: v })} options={CTA_OPTIONS} />
          <FieldInput label="Price line (optional)" placeholder="From ₦4,500" value={c.price} onChange={(v) => up({ price: v.slice(0, 24) })} />
        </Box>
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
          <SelectInput label="Where should it send people?" value={dest} onChange={(v) => up({ href: v === "store" ? `/store/${uid ?? ""}` : v === "custom" ? "https://" : v })} options={DEST} />
          {dest === "custom" && <FieldInput label="Link" value={c.href} onChange={(v) => up({ href: v })} placeholder="https://" />}
        </Box>
        {hasModal && (
          <Stack gap={1.5} sx={{ p: 2, borderRadius: "14px", border: `1px dashed ${palette.accent}` }}>
            <Typography sx={{ fontWeight: 800, fontSize: 14, color: fg.primary }}>Popup extras</Typography>
            <FieldInput label="Promo code (optional)" placeholder="DETTY10" value={c.code} onChange={(v) => up({ code: v.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12) })} helper="Shoppers can copy it with one tap" />
            <SwitchField label="Show a countdown" hint="Counts down to the last day of your campaign" checked={c.countdown} onChange={(v) => up({ countdown: v })} />
          </Stack>
        )}
        {issues.length > 0 && !admin && (
          <Stack gap={0.5} sx={{ p: 1.5, borderRadius: "12px", backgroundColor: "rgba(217,119,6,.1)", border: "1px solid rgba(217,119,6,.35)" }}>
            {issues.map((i) => <Stack key={i} direction="row" gap={1} alignItems="center" sx={{ fontSize: 13.5, color: fg.primary }}><Warning20Filled style={{ color: palette.warning, flex: "none" }} />{i}</Stack>)}
          </Stack>
        )}
      </Stack>
    </Panel>
  );
}
