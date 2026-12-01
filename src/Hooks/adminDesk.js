// @ts-nocheck
import { adminInviteApi, adminLogApi, adminSupportApi, countryApi, toPage } from "@/services/api";
import { useApiMutation, useApiQuery } from "./api";

/** GET /admin/support-tickets?offset&limit&status */
export const useAdminTickets = (page = 1, limit = 15, status = "") =>
  useApiQuery(["admin-tickets", page, limit, status], async () => toPage(await adminSupportApi.list({ offset: (page - 1) * limit, limit, status: status || undefined })), { keepPreviousData: true });

export const useSupportAgents = () => useApiQuery(["support-agents"], adminSupportApi.agents, { staleTime: 5 * 60_000 });
export const useAdminTicketThread = (id) => useApiQuery(["admin-ticket", id], () => adminSupportApi.thread(id), { enabled: Boolean(id) });

/** reply · transfer · accept/decline a transfer */
export function useAdminTicketActions() {
  const invalidate = ["admin-tickets", "admin-ticket"];
  const reply = useApiMutation(({ id, body }) => adminSupportApi.reply(id, body), { invalidate, success: "Reply sent" });
  const transfer = useApiMutation(({ id, assignedTo }) => adminSupportApi.transfer(id, assignedTo), { invalidate });
  const decide = useApiMutation(({ id, decision }) => adminSupportApi.decide(id, decision), { invalidate });
  return { reply, transfer, decide };
}

/** GET /admin/logs */
export const useAdminLogs = (page = 1, limit = 20) =>
  useApiQuery(["admin-logs", page, limit], async () => toPage(await adminLogApi.list({ offset: (page - 1) * limit, limit })), { keepPreviousData: true });
export const useAdminLog = (id) => useApiQuery(["admin-log", id], () => adminLogApi.get(id), { enabled: Boolean(id) });

/** POST /admin/countries/create */
export const useCreateCountry = () => useApiMutation((body) => countryApi.create(body), { invalidate: ["countries"] });

/** POST /admin/admin/:id/invitation/resend */
export const useResendInvite = () => useApiMutation((adminId) => adminInviteApi.resend(adminId), { invalidate: ["admins"] });
