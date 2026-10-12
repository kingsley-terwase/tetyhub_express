import { useVendorBookings, useVendorAction } from "@/Hooks/vendor";
import { useState, useEffect, useMemo } from "react";
import { rules } from "@/config/platform";
import { vendorApi } from "@/services/vendorApi";
import { Box, Stack } from "@mui/material";
import { PageHeader, PillTabs, PanelSkeleton, Panel, EmptyState } from "@/components/dashboard";
import { Calendar24Regular } from "@fluentui/react-icons";
import { TABS } from "./data";
import BookingCard from "./BookingCard";
import CompleteDialog from "./CompleteDialog";

export default function BookingsPage() {
  const { data, loading } = useVendorBookings();
  const { run, busy } = useVendorAction();
  const [list, setList] = useState([]);
  const [tab, setTab] = useState("requested");
  const [finishing, setFinishing] = useState(null);

  useEffect(() => { if (data) setList(data); }, [data]);

  const counts = useMemo(() => list.reduce((m, b) => ({ ...m, [b.status]: (m[b.status] ?? 0) + 1 }), { all: list.length }), [list]);
  const tabs = TABS.map((t) => ({ ...t, count: counts[t.id] ?? 0 }));
  const visible = tab === "all" ? list : list.filter((b) => b.status === tab);

  const setStatus = (id, status) => setList((cur) => cur.map((b) => (b.id === id ? { ...b, status, ...(status === "awaiting_release" ? { releaseInHours: rules.escrowAutoReleaseHours.default } : {}) } : b)));

  const onAction = async (b, action) => {
    if (action === "complete") return setFinishing(b);
    if (action === "accept") { if (await run(() => vendorApi.respondToBooking(b.id, "accept"), `Booking ${b.ref} accepted`)) setStatus(b.id, "confirmed"); }
    if (action === "decline") { if (await run(() => vendorApi.respondToBooking(b.id, "decline"), `Booking ${b.ref} declined`)) setStatus(b.id, "cancelled"); }
    if (action === "start") { if (await run(() => vendorApi.markBookingStarted(b.id), `${b.ref} marked as started`)) setStatus(b.id, "in_progress"); }
    return undefined;
  };

  return (
    <Box sx={{ maxWidth: 1180, mx: "auto" }}>
      <PageHeader
        eyebrow="Sell"
        title="Bookings"
        subtitle={`Accept within ${rules.bookingResponseHours} hours, do the job, upload proof — and your money is released after the buyer confirms.`}
      />
      <Box sx={{ mb: 2.5 }}><PillTabs tabs={tabs} value={tab} onChange={setTab} /></Box>

      {loading ? (
        <Stack gap={2}><PanelSkeleton height={190} /><PanelSkeleton height={190} /></Stack>
      ) : visible.length === 0 ? (
        <Panel><EmptyState icon={Calendar24Regular} title="Nothing here yet" body="Bookings in this state will appear here." /></Panel>
      ) : (
        <Stack gap={2}>{visible.map((b) => <BookingCard key={b.id} b={b} onAction={onAction} busy={busy} />)}</Stack>
      )}

      {finishing && <CompleteDialog booking={finishing} onClose={() => setFinishing(null)} onDone={(id) => { setStatus(id, "awaiting_release"); setFinishing(null); }} />}
    </Box>
  );
}
