// @ts-nocheck
import { useAuthStore } from "@/store/auth";
import { ordersApi, returnsApi, toPage } from "@/services/api";
import { useApiMutation, useApiQuery } from "./api";

const useAuthed = () => useAuthStore((s) => s.isAuthenticated);

/** scope: "customer" | "vendor" | "admin" — `filters.status` becomes `order_status` on the admin list. */
export const useOrders = (scope, page = 1, limit = 10, filters = {}, options = {}) =>
  useApiQuery(["orders", scope, page, limit, filters], async () => {
    const params = { offset: (page - 1) * limit, limit };
    if (filters.status && filters.status !== "all") params.order_status = filters.status;
    return toPage(await ordersApi(scope).list(params));
  }, { keepPreviousData: true, ...options, enabled: useAuthed() && options.enabled !== false });

export const useOrder = (scope, id, options = {}) => useApiQuery(["order", scope, id], () => ordersApi(scope).view(id), { enabled: useAuthed() && Boolean(id), ...options });

/** Customer returns */
export const useReturns = (page = 1, limit = 10) =>
  useApiQuery(["returns", page, limit], async () => toPage(await returnsApi.list({ offset: (page - 1) * limit, limit })), { enabled: useAuthed(), keepPreviousData: true });
export const useReturn = (id) => useApiQuery(["return", id], () => returnsApi.view(id), { enabled: useAuthed() && Boolean(id) });
export const useCreateReturn = () =>
  useApiMutation(({ orderId, body }) => returnsApi.create(orderId, body), { success: "Return request sent", invalidate: ["returns", "order", "orders"] });
