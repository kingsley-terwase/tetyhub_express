import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Stack, Typography } from "@mui/material";
import { Calendar24Regular, Clock24Regular, Location24Regular } from "@fluentui/react-icons";
import { ActionButton, EmptyState, Panel, PanelSkeleton, Pill, formatWhen } from "@/components/dashboard";
import { useColor } from "@/contexts/color";
import { formatNaira } from "@/config/platform";
import { BOOKING_STATUS } from "@/lib/vendorStatus";
import { useVendorAction } from "@/Hooks/vendor";
import { vendorApi } from "@/services/vendorApi";
import { typefaces } from "@/lib/theme";

export default function Upcoming({ data, loading }) {
  const navigate = useNavigate();
  const { fg, border, bg } = useColor();
  const { run, busy } = useVendorAction();
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(data?.upcomingBookings ?? []);
  }, [data]);

  if (loading) return <PanelSkeleton height={340} />;

  const decide = async (b, decision) => {
    const res = await run(() => vendorApi.respondToBooking(b.id, decision), decision === "accept" ? `Booking ${b.ref} accepted` : `Booking ${b.ref} declined`);
    if (res) setItems((cur) => (decision === "accept" ? cur.map((x) => (x.id === b.id ? { ...x, status: "confirmed" } : x)) : cur.filter((x) => x.id !== b.id)));
  };

  return (
    <Panel
      title="Upcoming bookings"
      subtitle="Accept requests quickly — buyers book the fastest responders"
      padded={false}
      action={<ActionButton size="sm" variant="ghost" onClick={() => navigate("/dashboard/seller/bookings")}>View all</ActionButton>}
    >
      {items.length === 0 ? (
        <EmptyState icon={Calendar24Regular} title="No upcoming bookings" body="When buyers book your services they'll appear here." />
      ) : (
        <Stack>
          {items.map((b, i) => {
            const st = BOOKING_STATUS[b.status];
            return (
              <Box key={b.id} sx={{ px: 2.5, py: 2, borderTop: i === 0 ? "none" : `1px solid ${border.secondary}`, "&:hover": { backgroundColor: bg.secondary } }}>
                <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" gap={1.5}>
                  <Box sx={{ minWidth: 0 }}>
                    <Stack direction="row" alignItems="center" gap={1} flexWrap="wrap">
                      <Typography sx={{ fontFamily: typefaces.display, fontWeight: 700, fontSize: 15, color: fg.primary }}>{b.customer}</Typography>
                      <Pill tone={st.tone}>{st.label}</Pill>
                    </Stack>
                    <Typography sx={{ mt: 0.25, fontSize: 13.5, color: fg.secondary }}>{b.service} · {b.packageName}</Typography>
                    <Stack direction="row" gap={2} flexWrap="wrap" sx={{ mt: 0.75, color: fg.tertiary }}>
                      <Stack direction="row" alignItems="center" gap={0.5}><Clock24Regular style={{ fontSize: 15 }} /><Typography sx={{ fontSize: 12.5 }}>{formatWhen(b.scheduledAt)}</Typography></Stack>
                      <Stack direction="row" alignItems="center" gap={0.5}><Location24Regular style={{ fontSize: 15 }} /><Typography sx={{ fontSize: 12.5 }}>{b.area}</Typography></Stack>
                    </Stack>
                  </Box>
                  <Stack alignItems={{ sm: "flex-end" }} gap={1} sx={{ flexShrink: 0 }}>
                    <Typography sx={{ fontFamily: typefaces.display, fontWeight: 800, fontSize: 17, color: fg.primary }}>{formatNaira(b.providerPayout)}</Typography>
                    <Typography sx={{ fontSize: 11.5, color: fg.tertiary, mt: -0.75 }}>after {formatNaira(b.commission)} commission</Typography>
                    {b.status === "requested" && (
                      <Stack direction="row" gap={1}>
                        <ActionButton size="sm" variant="outline" disabled={busy} onClick={() => decide(b, "decline")}>Decline</ActionButton>
                        <ActionButton size="sm" disabled={busy} onClick={() => decide(b, "accept")}>Accept</ActionButton>
                      </Stack>
                    )}
                  </Stack>
                </Stack>
                {b.status === "requested" && b.respondWithinHours !== undefined && (
                  <Typography sx={{ mt: 1, fontSize: 12, fontWeight: 600, color: fg.tertiary }}>
                    Reply within {b.respondWithinHours}h or the request expires
                  </Typography>
                )}
              </Box>
            );
          })}
        </Stack>
      )}
    </Panel>
  );
}
