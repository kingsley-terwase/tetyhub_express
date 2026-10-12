// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useMemo, useEffect } from "react";
import { INITIAL_THREAD, PROVIDER } from "./data";

/** State, data and handlers for TrackOrderPage. */
export function useTrackOrderPage() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state || {};
  const orderId = state.orderId || "TH-482913";
  const total = state.total ?? 61500;
  const items = state.items || [
    {
      id: "c1",
      title: "Deep home window cleaning (up to 3 rooms)",
      sellerName: "SparkleCo",
      qty: 1,
      price: 12000,
    },
    {
      id: "c2",
      title: "Add-on: Oven deep clean",
      sellerName: "SparkleCo",
      qty: 1,
      price: 4500,
    },
  ];
  const schedule = state.schedule || { date: "4 Aug 2026", time: "10:00 AM" };
  const address = state.address || "12 Admiralty Way, Lekki Phase 1, Lagos";

  // Mock current stage — wire this to your real order status.
  const [stageIndex] = useState(1);
  const [showCancel, setShowCancel] = useState(false);
  const [showReschedule, setShowReschedule] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showCall, setShowCall] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [newDate, setNewDate] = useState(schedule.date);
  const [newTime, setNewTime] = useState(schedule.time);
  const [cancelled, setCancelled] = useState(false);
  const [rescheduled, setRescheduled] = useState(false);
  const [thread, setThread] = useState(INITIAL_THREAD);
  const [draft, setDraft] = useState("");
  const [toast, setToast] = useState("");
  const [copied, setCopied] = useState(false);

  const itemCount = useMemo(
    () => items.reduce((n, it) => n + (it.qty || 1), 0),
    [items],
  );

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const confirmCancel = () => {
    setCancelled(true);
    setShowCancel(false);
    setToast("Booking cancelled — refund is on its way.");
  };

  const confirmReschedule = () => {
    setRescheduled(true);
    setShowReschedule(false);
    setToast("Booking rescheduled.");
  };

  const sendMessage = () => {
    if (!draft.trim()) return;
    setThread((prev) => [
      ...prev,
      { from: "me", text: draft.trim(), time: "Just now" },
    ]);
    setDraft("");
  };

  const copyNumber = () => {
    navigator.clipboard?.writeText(PROVIDER.phone).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const downloadReceipt = () => {
    setToast(`Receipt for ${orderId} downloaded.`);
  };

  return { address, bg, border, cancelled, confirmCancel, confirmReschedule, copied, copyNumber, downloadReceipt, draft, fg, itemCount, items, main, navigate, newDate, newTime, orderId, rescheduled, schedule, sendMessage, setDraft, setNewDate, setNewTime, setShowCall, setShowCancel, setShowHelp, setShowMessage, setShowReschedule, showCall, showCancel, showHelp, showMessage, showReschedule, stageIndex, thread, toast, total };
}
