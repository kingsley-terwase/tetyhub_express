// @ts-nocheck
import { useEffect, useState } from "react";
import StepShell from "../../../StepShell";
import { Stack, Typography, Box, InputBase, Skeleton } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { formatMoney } from "@/lib/format";
import { SelectInput } from "@/components/dashboard";

const tag = (t) => ({ fastest: "Fastest", cheapest: "Cheapest" }[t] ?? t);

function Option({ o, picked, onPick, border, fg, main }) {
  return (
    <Box onClick={onPick} sx={{ display: "flex", alignItems: "center", gap: 1.25, border: `1px solid ${picked ? main.primary : border.primary}`, backgroundColor: picked ? `${main.primary}0a` : "transparent", borderRadius: radiusTokens.sm ?? 8, px: 1.4, py: 1.1, cursor: "pointer", minWidth: 0 }}>
      <Box sx={{ width: 18, height: 18, borderRadius: "50%", flexShrink: 0, border: `2px solid ${picked ? main.primary : border.primary}`, display: "grid", placeItems: "center" }}>{picked && <Box sx={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: main.primary }} />}</Box>
      {o.courier_image && <Box component="img" src={o.courier_image} alt="" sx={{ width: 28, height: 28, borderRadius: 1, objectFit: "cover", flexShrink: 0 }} />}
      <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography noWrap sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}>{o.courier_name}{(o.recommended_as ?? []).map((t) => <Box key={t} component="span" sx={{ ml: 0.75, px: 0.75, py: 0.1, borderRadius: 99, fontSize: 10.5, fontWeight: 700, color: main.primary, backgroundColor: `${main.primary}14` }}>{tag(t)}</Box>)}</Typography>
        <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>{o.delivery_eta}{o.service_type ? ` · ${o.service_type === "dropoff" ? "Drop-off at station" : "Pickup from seller"}` : ""}</Typography>
      </Stack>
      <Typography sx={{ fontSize: 13.5, fontWeight: 800, color: fg.primary, whiteSpace: "nowrap" }}>{formatMoney(o.amount, o.currency)}</Typography>
    </Box>
  );
}


/** "Rates refresh in 12s" — quotes expire within seconds, so the buyer can see (and trigger) the renewal. */
function RatesTimer({ delivery, fg, main }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  if (!delivery.fetchedAt) return null;
  const left = Math.max(0, Math.ceil((delivery.fetchedAt + delivery.ttlMs - now) / 1000));
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.2 }}>
      <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>{delivery.refreshing ? "Updating prices…" : left > 0 ? `Prices refresh in ${left}s` : "Refreshing prices…"}</Typography>
      <Typography onClick={() => !delivery.refreshing && delivery.refresh({ background: true })} sx={{ fontSize: 12, fontWeight: 700, color: main.primary, cursor: delivery.refreshing ? "default" : "pointer", opacity: delivery.refreshing ? 0.5 : 1 }}>Refresh rates</Typography>
    </Stack>
  );
}

export default function Step2Delivery({ border, contactSaved, delivery, editingSchedule, fg, main, saveSchedule, schedule, scheduleComplete, scheduleSaved, setEditingSchedule, setSchedule }) {
  const quote = (p) => p.options?.find((o) => o.quote_id === delivery.selected[p.package_group_key]);
  return (
    <StepShell number={2} title="Delivery method" complete={scheduleSaved} editing={editingSchedule} onChangeClick={() => setEditingSchedule(true)} disabled={!contactSaved} border={border} fg={fg} main={main}>
      {!contactSaved ? (
        <Typography sx={{ fontSize: 12.5, color: fg.tertiary, pl: { xs: 0, sm: 4.4 } }}>Add your delivery address first.</Typography>
      ) : !editingSchedule && scheduleSaved ? (
        <Stack gap={0.3} sx={{ pl: { xs: 0, sm: 4.4 } }}>
          {delivery.packages.map((p) => <Typography key={p.package_group_key} sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}>{quote(p)?.courier_name ?? "Standard delivery"} · {quote(p)?.delivery_eta}</Typography>)}
          {!delivery.packages.length && <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}>No shipping needed</Typography>}
          {schedule.notes && <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>Note: {schedule.notes}</Typography>}
        </Stack>
      ) : (
        <Box sx={{ pl: { xs: 0, sm: 4.4 } }}>
          {delivery.loading ? <Stack gap={1}><Skeleton variant="rounded" height={52} /><Skeleton variant="rounded" height={52} /></Stack>
            : delivery.error ? <Box><Typography sx={{ fontSize: 13, color: "#d64545", mb: 1 }}>{delivery.error}</Typography><Typography onClick={delivery.retry} sx={{ fontSize: 13, fontWeight: 700, color: main.primary, cursor: "pointer" }}>Try again</Typography></Box>
            : (
              <Stack gap={1.8}>
                {delivery.categoryId && (
                  <SelectInput label="What are you ordering?" helper="The seller hasn't set a package type, so pick the closest one to get accurate courier prices." value={delivery.categoryId} onChange={(v) => delivery.setCategory(Number(v))} options={delivery.categories.map((c) => ({ value: c.category_id, label: c.category }))} />
                )}
                <RatesTimer delivery={delivery} fg={fg} main={main} />
                {delivery.packages.map((p, i) => (
                  <Box key={p.package_group_key}>
                    {delivery.sellerNames[p.vendor_id] && <Typography sx={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.4, textTransform: "uppercase", color: fg.tertiary, mb: 0.3 }}>Sold by {delivery.sellerNames[p.vendor_id]}</Typography>}
                    <Typography sx={{ fontSize: 12, fontWeight: 700, color: fg.secondary, mb: 0.75 }}>{delivery.packages.length > 1 ? `Package ${i + 1}: ` : ""}{(p.items ?? []).map((it) => `${it.name} ×${it.quantity}`).join(", ")}</Typography>
                    <Stack gap={0.9}>{p.options.map((o) => <Option key={o.quote_id} o={o} picked={delivery.selected[p.package_group_key] === o.quote_id} onPick={() => delivery.pick(p.package_group_key, o.quote_id)} {...{ border, fg, main }} />)}</Stack>
                  </Box>
                ))}
                {!delivery.packages.length && <Typography sx={{ fontSize: 13, color: fg.secondary }}>Nothing in your cart needs shipping.</Typography>}
              </Stack>
            )}
          <Box sx={{ mt: 1.6 }}>
            <Typography sx={{ fontSize: 12, fontWeight: 600, color: fg.secondary, mb: 0.6 }}>Delivery note (optional)</Typography>
            <Box sx={{ border: `1px solid ${border.primary}`, borderRadius: radiusTokens.sm ?? 8, px: 1.4, py: 1 }}>
              <InputBase value={schedule.notes} onChange={(e) => setSchedule({ ...schedule, notes: e.target.value })} placeholder="Gate code, landmark, or anything the rider should know…" multiline minRows={2} sx={{ fontSize: 13, width: "100%", color: fg.primary }} />
            </Box>
          </Box>
          <Box onClick={saveSchedule} sx={{ display: { xs: "flex", sm: "inline-flex" }, alignItems: "center", justifyContent: "center", width: { xs: "100%", sm: "auto" }, mt: 1.8, backgroundColor: scheduleComplete ? main.primary : border.primary, color: "#fff", borderRadius: radiusTokens.sm ?? 8, px: 2.4, py: 1, minHeight: 44, fontSize: 13, fontWeight: 700, fontFamily: typefaces.primary, cursor: scheduleComplete ? "pointer" : "not-allowed" }}>Save & continue</Box>
        </Box>
      )}
    </StepShell>
  );
}
