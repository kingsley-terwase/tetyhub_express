import { useEffect, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Attach24Regular, CheckmarkCircle24Regular, DocumentText24Regular } from "@fluentui/react-icons";
import { ActionButton, EmptyState, FieldInput, PageHeader, Panel, PanelSkeleton, Pill, formatWhen } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { alpha } from "@/config/brand";
import { formatNaira, rules } from "@/config/platform";
import { DISPUTE_STATUS } from "@/lib/vendorStatus";
import { useVendorAction, useVendorDisputes } from "@/Hooks/vendor";
import { vendorApi } from "@/services/vendorApi";
import { palette, radius, typefaces } from "@/lib/theme";

const OUTCOMES = [
  { title: "Full refund", body: "Provider no-show or work not done. Provider receives a strike." },
  { title: "Partial refund", body: "Half-done or below-spec work. Refund part, release the rest." },
  { title: "Release to provider", body: "Work matches the package. Payment is released as normal." },
];

export default function DisputesPage() {
  const { data, loading } = useVendorDisputes();
  const { run, busy } = useVendorAction();
  const { fg, border, bg } = useColor();
  const [list, setList] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [reply, setReply] = useState("");
  const [files, setFiles] = useState([]);

  useEffect(() => {
    if (data) { setList(data); setActiveId((cur) => cur ?? data[0]?.id ?? null); }
  }, [data]);

  const active = list.find((d) => d.id === activeId);

  const submit = async () => {
    const res = await run(() => vendorApi.respondToDispute(active.id, { reply, files: files.map((f) => f.name) }), "Your response was sent to TetyHub for review");
    if (res) { setList((cur) => cur.map((d) => (d.id === active.id ? { ...d, status: "under_review" } : d))); setReply(""); setFiles([]); }
  };

  return (
    <Box sx={{ maxWidth: 1180, mx: "auto" }}>
      <PageHeader
        eyebrow="Customers"
        title="Disputes"
        subtitle={`Buyers can raise an issue within ${rules.disputeWindowHours} hours of completion. Respond with proof — we review the chat, photos and timestamps and decide fairly.`}
      />

      {loading ? <PanelSkeleton height={360} /> : list.length === 0 ? (
        <Panel><EmptyState icon={CheckmarkCircle24Regular} title="No disputes" body="Great work. Keep your completion rate high and your chats on-platform." /></Panel>
      ) : (
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 0.9fr) minmax(0, 1.5fr)" }, gap: 2.5, alignItems: "start" }}>
          <Panel padded={false} title="Cases">
            <Stack>
              {list.map((d, i) => {
                const st = DISPUTE_STATUS[d.status];
                const sel = d.id === activeId;
                return (
                  <Box key={d.id} onClick={() => setActiveId(d.id)} sx={{ px: 2.5, py: 2, cursor: "pointer", borderTop: i === 0 ? "none" : `1px solid ${border.secondary}`, backgroundColor: sel ? alpha(palette.primary, 0.07) : "transparent", borderLeft: `3px solid ${sel ? palette.primary : "transparent"}`, "&:hover": { backgroundColor: sel ? alpha(palette.primary, 0.07) : bg.secondary } }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" gap={1}>
                      <Typography sx={{ fontWeight: 700, fontSize: 14.5 }}>{d.bookingRef}</Typography>
                      <Pill tone={st.tone}>{st.label}</Pill>
                    </Stack>
                    <Typography sx={{ mt: 0.5, fontSize: 13.5, color: fg.secondary }}>{d.reason}</Typography>
                    <Typography sx={{ mt: 0.25, fontSize: 12.5, color: fg.tertiary }}>{d.customer} · {formatNaira(d.amount)}</Typography>
                  </Box>
                );
              })}
            </Stack>
          </Panel>

          {active && (
            <Stack gap={2.5}>
              <Panel title={`${active.bookingRef} · ${active.service}`} subtitle={`Opened ${formatWhen(active.openedAt)}`} action={<Pill tone={DISPUTE_STATUS[active.status].tone}>{DISPUTE_STATUS[active.status].label}</Pill>}>
                <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", color: fg.tertiary, mb: 0.75 }}>BUYER'S CLAIM</Typography>
                <Typography sx={{ fontSize: 14.5, lineHeight: 1.65, p: 2, borderRadius: radius[6], backgroundColor: bg.secondary }}>{active.buyerClaim ?? active.reason}</Typography>

                {active.evidence && (
                  <Stack gap={0.75} sx={{ mt: 2 }}>
                    <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", color: fg.tertiary }}>EVIDENCE ON FILE</Typography>
                    {active.evidence.map((e) => (
                      <Stack key={e} direction="row" gap={1} alignItems="center" sx={{ color: fg.secondary }}>
                        <DocumentText24Regular style={{ fontSize: 18 }} />
                        <Typography sx={{ fontSize: 13.5 }}>{e}</Typography>
                      </Stack>
                    ))}
                  </Stack>
                )}

                {active.status === "resolved" && (
                  <Box sx={{ mt: 2, p: 2, borderRadius: radius[6], backgroundColor: alpha(palette.success, 0.1) }}>
                    <Typography sx={{ fontWeight: 700, fontSize: 14 }}>Outcome: {active.outcome}</Typography>
                  </Box>
                )}
              </Panel>

              {active.status === "awaiting_provider" && (
                <Panel title="Your response" subtitle={`Reply within ${active.respondWithinHours}h so the review isn't decided without your side`}>
                  <FieldInput multiline rows={5} value={reply} onChange={setReply} placeholder="Describe what was done, when, and anything the buyer agreed to. Stick to facts." />
                  <Box component="label" sx={{ mt: 1.5, display: "inline-flex", alignItems: "center", gap: 1, cursor: "pointer", color: palette.primary, fontWeight: 600, fontSize: 14 }}>
                    <Attach24Regular style={{ fontSize: 20 }} />
                    {files.length ? `${files.length} file${files.length > 1 ? "s" : ""} attached` : "Attach photos or documents"}
                    <input hidden type="file" multiple onChange={(e) => setFiles(Array.from(e.target.files ?? []))} />
                  </Box>
                  <Stack direction="row" justifyContent="flex-end" sx={{ mt: 2 }}>
                    <ActionButton disabled={reply.trim().length < 20 || busy} onClick={submit}>{busy ? "Sending…" : "Send response"}</ActionButton>
                  </Stack>
                </Panel>
              )}
            </Stack>
          )}
        </Box>
      )}

      <Panel title="How we decide" sx={{ mt: 3 }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
          {OUTCOMES.map((o) => (
            <Box key={o.title} sx={{ p: 2, borderRadius: radius[6], border: `1px solid ${border.secondary}` }}>
              <Typography sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 15 }}>{o.title}</Typography>
              <Typography sx={{ mt: 0.5, fontSize: 13.5, color: fg.secondary, lineHeight: 1.6 }}>{o.body}</Typography>
            </Box>
          ))}
        </Box>
        <Typography sx={{ mt: 2, fontSize: 13, color: fg.tertiary }}>
          Disputes are only handled for bookings paid on TetyHub. {rules.strikes.suspendAt} strikes lead to suspension.
        </Typography>
      </Panel>
    </Box>
  );
}
