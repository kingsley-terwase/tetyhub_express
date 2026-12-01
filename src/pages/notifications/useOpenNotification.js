// @ts-nocheck
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth";
import { useNotificationActions } from "@/Hooks/notifications";
import { notificationTarget } from "./notificationLib";

/** Click handler shared by every notification list: mark read, then follow its link if it has one. */
export function useOpenNotification(after) {
  const navigate = useNavigate();
  const permission = useAuthStore((s) => s.permission);
  const { markRead } = useNotificationActions();
  return async (n) => {
    if (n.unread) markRead.run(n.id);
    const to = notificationTarget(n, permission);
    after?.();
    if (to) navigate(to);
  };
}
