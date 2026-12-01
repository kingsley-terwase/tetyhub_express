// @ts-nocheck
import { useCallback, useEffect, useState } from "react";
import { getErrorMessage } from "@/Utils/Msg";
import { useNotification } from "@/contexts/notification";
import { extractList } from "@/lib/marketplace";
import { apiGet } from "./catalog";
import { call } from "@/services/api";

export const normalizeTicket = (t) => ({
  id: t.id,
  subject: t.subject ?? "Support request",
  status: String(t.status ?? "open").toLowerCase(),
  priority: String(t.priority ?? "medium").toLowerCase(),
  category: t.category ?? "general",
  createdAt: t.created_at ?? t.createdAt ?? null,
  updatedAt: t.updated_at ?? t.updatedAt ?? t.created_at ?? null,
});

export const normalizeMessage = (m) => ({
  id: m.id ?? `${m.created_at}-${m.message?.slice?.(0, 8)}`,
  text: m.message ?? m.body ?? m.content ?? "",
  // API: role = "customer" | "vendor" for the ticket owner, anything else is staff.
  fromStaff: m.role ? !["customer", "vendor", "user"].includes(String(m.role).toLowerCase()) : Boolean(m.is_staff ?? m.is_admin ?? false),
  internal: Boolean(m.is_internal),
  author: [m.firstname, m.lastname].filter(Boolean).join(" ").trim() || m.sender_name || null,
  attachment: m.attachment ?? null,
  at: m.created_at ?? m.createdAt ?? null,
});

/**
 * Customer support tickets (Postman: "Support Tickets").
 *   GET   /support-tickets              · POST  /support-tickets/create
 *   GET   /support-tickets/:id/messages · PATCH /support-tickets/:id/reply
 */
export function useSupportTickets(enabled = true) {
  const { success, error } = useNotification();
  const [state, setState] = useState({ loading: enabled, tickets: [] });

  const load = useCallback(async () => {
    if (!enabled) return;
    setState((s) => ({ ...s, loading: true }));
    try {
      const result = await apiGet("/support-tickets", { limit: 30, offset: 0 });
      setState({ loading: false, tickets: extractList(result).map(normalizeTicket) });
    } catch {
      setState({ loading: false, tickets: [] });
    }
  }, [enabled]);

  useEffect(() => {
    load();
  }, [load]);

  const create = useCallback(
    async (body) => {
      try {
        const res = await call("post", "/support-tickets/create", { body, form: true });
        success(res.message || "Ticket created — we'll reply soon.");
        await load();
        return res.result ?? true;
      } catch (e) {
        error(getErrorMessage(e, "Could not create your ticket"));
        return false;
      }
    },
    [load, success, error],
  );

  return { ...state, reload: load, create };
}

/** One ticket's conversation. */
export function useTicketThread(ticketId) {
  const { error } = useNotification();
  const [state, setState] = useState({ loading: true, messages: [], sending: false });

  const load = useCallback(async () => {
    if (!ticketId) return;
    setState((s) => ({ ...s, loading: true }));
    try {
      // `await` must run here, inside the async function — not inside the setState callback.
      const result = await apiGet(`/support-tickets/${ticketId}/messages`);
      const messages = extractList(result).filter((m) => !m.is_internal).map(normalizeMessage);
      setState((s) => ({ ...s, loading: false, messages }));
    } catch {
      setState((s) => ({ ...s, loading: false, messages: [] }));
    }
  }, [ticketId]);

  useEffect(() => {
    load();
  }, [load]);

  const reply = useCallback(
    async (message, attachment) => {
      setState((s) => ({ ...s, sending: true }));
      try {
        await call("patch", `/support-tickets/${ticketId}/reply`, { body: { message, attachment }, form: true });
        await load();
        return true;
      } catch (e) {
        error(getErrorMessage(e, "Could not send your reply"));
        return false;
      } finally {
        setState((s) => ({ ...s, sending: false }));
      }
    },
    [ticketId, load, error],
  );

  return { ...state, reply };
}