// @ts-nocheck
import { useAuthStore } from "@/store/auth";
import { bookmarkApi, reviewApi, toPage } from "@/services/api";
import { useApiMutation, useApiQuery } from "./api";

/** GET /service-bookmarks */
export const useBookmarks = (page = 1, limit = 20) =>
  useApiQuery(["bookmarks", page, limit], async () => toPage(await bookmarkApi.list({ offset: (page - 1) * limit, limit })), { enabled: useAuthStore((s) => s.isAuthenticated), keepPreviousData: true });

/** POST /services/:id/bookmark · DELETE /services/bookmarks/:bookmarkId/remove */
export function useBookmarkActions() {
  const add = useApiMutation((serviceId) => bookmarkApi.add(serviceId), { success: "Saved to your bookmarks", invalidate: ["bookmarks"] });
  const remove = useApiMutation((bookmarkId) => bookmarkApi.remove(bookmarkId), { success: "Removed from bookmarks", invalidate: ["bookmarks"] });
  return { add, remove };
}

/** POST /reviews/{product|service}/:id/create */
export const useCreateReview = () =>
  useApiMutation(({ kind, id, rating, comment }) => reviewApi.create(kind, id, { rating, comment }), { success: "Thanks — your review is in", invalidate: ["reviews"] });
