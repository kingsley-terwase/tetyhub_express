import { useState } from "react";
import { Box, Stack } from "@mui/material";
import { AlertRegular } from "@fluentui/react-icons";
import { ActionButton, EmptyState, PageHeader, Pager, Panel, PanelSkeleton, PillTabs, SelectInput } from "@/components/dashboard";
import { ConfirmActionModal } from "@/components/feature";
import { useNotificationActions, useNotifications, useUnreadCount } from "@/Hooks/notifications";
import NotificationList from "./NotificationList";
import { NOTIFICATION_TYPES } from "./notificationLib";
import { useOpenNotification } from "./useOpenNotification";

const LIMIT = 15;

/** Full notifications screen (also embedded in the Account inbox with `embedded`). */
export default function NotificationsPage({ embedded = false }) {
  const [page, setPage] = useState(1);
  const [tab, setTab] = useState("all");
  const [type, setType] = useState("");
  const [confirm, setConfirm] = useState(false);
  const { data, loading, error, refetch } = useNotifications(page, LIMIT, { unread_only: tab === "unread", type });
  const { data: unread = 0 } = useUnreadCount();
  const { markAll } = useNotificationActions();
  const open = useOpenNotification();

  const doMarkAll = async () => { if (await markAll.run()) setConfirm(false); };

  return (
    <Box sx={{ maxWidth: embedded ? "none" : 900, mx: "auto" }}>
      <PageHeader eyebrow={embedded ? undefined : "Account"} title="Notifications" subtitle="Updates about your orders, payments, support tickets and account." actions={<ActionButton variant="outline" disabled={!unread} onClick={() => setConfirm(true)}>Mark all as read</ActionButton>} />
      <Stack direction={{ xs: "column", sm: "row" }} gap={1.5} justifyContent="space-between" sx={{ mb: 2 }}>
        <PillTabs value={tab} onChange={(v) => { setTab(v); setPage(1); }} tabs={[{ id: "all", label: "All" }, { id: "unread", label: "Unread", count: unread || undefined }]} />
        <Box sx={{ width: { xs: "100%", sm: 200 } }}><SelectInput value={type} onChange={(v) => { setType(v); setPage(1); }} options={NOTIFICATION_TYPES.map((t) => ({ value: t.id, label: t.label }))} /></Box>
      </Stack>
      <Panel padded={false}>
        {loading ? <Box sx={{ p: 2.5 }}><PanelSkeleton height={260} /></Box>
          : error ? <EmptyState icon={AlertRegular} title="We couldn't load notifications" body={error} action={<ActionButton onClick={() => refetch()}>Try again</ActionButton>} />
          : !data?.rows?.length ? <EmptyState icon={AlertRegular} title={tab === "unread" ? "You're all caught up" : "No notifications yet"} body="We'll let you know here when something needs your attention." />
          : <NotificationList items={data.rows} onSelect={open} />}
        <Pager page={page} limit={LIMIT} total={data?.total ?? 0} onChange={setPage} />
      </Panel>
      <ConfirmActionModal open={confirm} onClose={() => setConfirm(false)} onConfirm={doMarkAll} busy={markAll.busy} title="Mark all as read?" description={`This marks your ${unread} unread notification${unread === 1 ? "" : "s"} as read.`} confirmLabel="Mark all read" />
    </Box>
  );
}
