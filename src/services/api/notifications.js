// @ts-nocheck
import { call, fetchResult } from "./http";

/**
 * Notifications (every role).
 *   GET   /notifications?offset&limit&unread_only&type
 *   GET   /notifications/unread-count   → { count }
 *   GET   /notifications/:id
 *   PATCH /notifications/:id/read
 *   PATCH /notifications/mark-all-read
 */
export const notificationApi = {
  list: (params) => fetchResult("/notifications", params),
  unreadCount: async () => Number((await fetchResult("/notifications/unread-count"))?.count) || 0,
  get: (id) => fetchResult(`/notifications/${id}`),
  markRead: (id) => call("patch", `/notifications/${id}/read`),
  markAllRead: () => call("patch", "/notifications/mark-all-read"),
};
