import { useState } from "react";
import { Box, Popover, Stack, Typography } from "@mui/material";
import { AlertRegular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth";
import { useColor } from "@/contexts/color";
import { useNotificationActions, useNotifications, useUnreadCount } from "@/Hooks/notifications";
import { radius } from "@/lib/theme";
import NotificationList from "./NotificationList";
import { notificationsPath } from "./notificationLib";
import { useOpenNotification } from "./useOpenNotification";

/** Bell + live unread badge + latest-6 popover. Used in the dashboard navbar and the public header. */
export default function NotificationBell() {
  const { main, bg, border, fg } = useColor();
  const navigate = useNavigate();
  const permission = useAuthStore((s) => s.permission);
  const [anchor, setAnchor] = useState(null);
  const { data: count = 0 } = useUnreadCount();
  const { data } = useNotifications(1, 6, {});
  const { markAll } = useNotificationActions();
  const close = () => setAnchor(null);
  const open = useOpenNotification(close);

  return (
    <>
      <Box component="button" type="button" aria-label="Notifications" onClick={(e) => setAnchor(e.currentTarget)} sx={{ position: "relative", display: "flex", border: 0, background: "none", cursor: "pointer", color: "inherit", p: 0.5 }}>
        <AlertRegular fontSize={22} />
        {count > 0 && <Box sx={{ position: "absolute", minWidth: 18, height: 18, px: 0.5, borderRadius: 99, top: -3, right: -4, backgroundColor: main.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#fff" }}>{count > 9 ? "9+" : count}</Box>}
      </Box>
      <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={close} anchorOrigin={{ vertical: "bottom", horizontal: "right" }} transformOrigin={{ vertical: "top", horizontal: "right" }} slotProps={{ paper: { sx: { mt: 1, width: { xs: "92vw", sm: 400 }, maxHeight: 520, borderRadius: radius[6], backgroundColor: bg.tertiary, border: `1px solid ${border.primary}` } } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ px: 2, py: 1.5, borderBottom: `1px solid ${border.primary}` }}>
          <Typography sx={{ fontWeight: 800, fontSize: 15, color: fg.primary }}>Notifications</Typography>
          <Typography onClick={() => count && markAll.run()} sx={{ fontSize: 13, fontWeight: 700, color: count ? main.primary : fg.tertiary, cursor: count ? "pointer" : "default" }}>Mark all read</Typography>
        </Stack>
        {data?.rows?.length ? <NotificationList dense items={data.rows} onSelect={open} /> : <Typography sx={{ p: 3, textAlign: "center", fontSize: 14, color: fg.secondary }}>You're all caught up.</Typography>}
        <Box onClick={() => { close(); navigate(notificationsPath(permission)); }} sx={{ p: 1.5, textAlign: "center", fontSize: 13.5, fontWeight: 700, color: main.primary, cursor: "pointer", borderTop: `1px solid ${border.primary}` }}>View all notifications</Box>
      </Popover>
    </>
  );
}
