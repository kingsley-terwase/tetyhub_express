// @ts-nocheck
import { useCallback, useEffect, useState } from "react";
import { useNotification } from "@/contexts/notification";
import { getErrorMessage } from "@/Utils/Msg";
import { apiGet } from "./catalog";
import { reviewApi } from "@/services/api";
import { extractList } from "@/lib/marketplace";

/** Normalises one review row from the API into what the UI renders. */
export const normalizeReview = (r) => ({
  id: r.id,
  rating: Number(r.rating) || 0,
  title: r.title ?? null,
  comment: r.comment ?? r.body ?? r.review ?? "",
  author: r.reviewer_name ?? r.user_name ?? [r.user?.firstname, r.user?.lastname].filter(Boolean).join(" ") ?? "Verified buyer",
  verified: r.verified_purchase ?? r.is_verified ?? true,
  date: r.created_at ?? r.createdAt ?? null,
});

/**
 * Reviews for a product or service.
 *   POST /reviews/product/:id/create · POST /reviews/service/:id/create   (Postman)
 *   GET  /products/:id/reviews · /services/:id/reviews                  (not in Postman — empty list if absent)
 */
export function useReviews(kind, id) {
  const { success, error } = useNotification();
  const [state, setState] = useState({ loading: true, reviews: [], total: 0 });
  const base = kind === "service" ? "services" : "products";

  const load = useCallback(async () => {
    if (!id) return;
    setState((s) => ({ ...s, loading: true }));
    try {
      const result = await apiGet(`/${base}/${id}/reviews`, { limit: 20, offset: 0 });
      const list = extractList(result).map(normalizeReview);
      setState({ loading: false, reviews: list, total: result?.pagination?.total ?? result?.total ?? list.length });
    } catch { setState({ loading: false, reviews: [], total: 0 }); }
  }, [base, id]);

  useEffect(() => { load(); }, [load]);

  const submit = useCallback(async ({ rating, comment }) => {
    try { const res = await reviewApi.create(kind, id, { rating, comment }); success(res.message || "Thanks for your review!"); await load(); return true; }
    catch (e) { error(getErrorMessage(e, "Could not submit your review")); return false; }
  }, [base, id, load, success, error]);

  return { ...state, submit, reload: load };
}
