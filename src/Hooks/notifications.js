// @ts-nocheck
import { useAuthStore } from "@/store/auth";
import { notificationApi, toPage } from "@/services/api";
import { safeJson } from "@/lib/format";
import { useApiMutation, useApiQuery } from "./api";

const useAuthed = () => useAuthStore((s) => s.isAuthenticated);

/** Adds the parsed `meta` object (metadata arrives as a JSON string) and a boolean `unread`. */
export const normalizeNotification = (n) => ({ ...n, unread: !n.read_at, meta: safeJson(n.metadata) });

/** GET /notifications — `filters`: { unread_only, type }. */
export const useNotifications = (page = 1, limit = 20, filters = {}) =>
  useApiQuery(["notifications", "list", page, limit, filters], async () => {
    const params = { offset: (page - 1) * limit, limit, unread_only: Boolean(filters.unread_only), type: filters.type || undefined };
    const { rows, total } = toPage(await notificationApi.list(params));
    return { rows: rows.map(normalizeNotification), total: rows.length < limit && page === 1 ? rows.length : total };
  }, { enabled: useAuthed(), keepPreviousData: true });

/** GET /notifications/unread-count — polled once a minute while the tab is open. */
export const useUnreadCount = () =>
  useApiQuery(["notifications", "unread"], notificationApi.unreadCount, { enabled: useAuthed(), refetchInterval: 60_000, refetchOnWindowFocus: true });

/** PATCH …/:id/read and …/mark-all-read */
export function useNotificationActions() {
  const invalidate = [["notifications"]];
  const markRead = useApiMutation((id) => notificationApi.markRead(id), { success: null, invalidate });
  const markAll = useApiMutation(() => notificationApi.markAllRead(), { invalidate });
  return { markRead, markAll };
}
