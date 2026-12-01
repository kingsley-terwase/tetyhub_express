// @ts-nocheck
import { call, fetchResult } from "./http";

/**
 * Admin support desk.
 *   GET   /admin/support-tickets?offset&limit&status · GET /admin/support-tickets/agents
 *   PATCH /admin/support-tickets/:id/reply            (message, attachment, is_internal)
 *   POST  /admin/support-tickets/:id/transfer         (assigned_to)
 *   PATCH /admin/support-tickets/:id/transfer/decision (decision: accept | decline)
 *   GET   /support-tickets/:id                        thread (no admin "view" request in Postman)
 */
export const adminSupportApi = {
  list: (params) => fetchResult("/admin/support-tickets", params),
  agents: () => fetchResult("/admin/support-tickets/agents"),
  thread: (id) => fetchResult(`/support-tickets/${id}`),
  reply: (id, body) => call("patch", `/admin/support-tickets/${id}/reply`, { body, form: true }),
  transfer: (id, assignedTo) => call("post", `/admin/support-tickets/${id}/transfer`, { body: { assigned_to: assignedTo }, form: true }),
  decide: (id, decision) => call("patch", `/admin/support-tickets/${id}/transfer/decision`, { body: { decision }, form: true }),
};

/** Audit log — GET /admin/logs?offset&limit · GET /admin/logs/:id */
export const adminLogApi = {
  list: (params) => fetchResult("/admin/logs", params),
  get: (id) => fetchResult(`/admin/logs/${id}`),
};

/** Countries — POST /admin/countries/create (name, code, currency_id, status; optional flag, dial_code). */
export const countryApi = {
  create: (body) => call("post", "/admin/countries/create", { body, form: true }),
};

/** Admin invitations — POST /admin/admin/:id/invitation/resend */
export const adminInviteApi = {
  resend: (adminId) => call("post", `/admin/admin/${adminId}/invitation/resend`),
};
