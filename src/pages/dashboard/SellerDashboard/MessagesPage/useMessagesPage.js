// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { THREADS } from "./data";

/** State, data and handlers for MessagesPage. */
export function useMessagesPage() {
  const { fg, bg, border, main } = useColor();
  const location = useLocation();
  const preselected = location.state?.customer;
  const [activeId, setActiveId] = useState(THREADS[0]?.id);
  const [draft, setDraft] = useState("");
  const [threads, setThreads] = useState(THREADS);

  const active = threads.find((t) => t.id === activeId);

  const send = () => {
    if (!draft.trim() || !active) return;
    setThreads((ts) =>
      ts.map((t) =>
        t.id === active.id
          ? {
              ...t,
              messages: [
                ...t.messages,
                { from: "me", text: draft, time: "Now" },
              ],
              preview: draft,
            }
          : t,
      ),
    );
    setDraft("");
  };

  return { active, activeId, border, draft, fg, main, preselected, send, setActiveId, setDraft, threads };
}
