// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate, useLocation } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import { CANNED_RESPONSES, defaultReply } from "./data";

/** State, data and handlers for SupportChatPage. */
export function useSupportChatPage() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();
  const location = useLocation();
  const scrollRef = useRef(null);

  const state = location.state || {};
  const orderId = state.orderId;

  const [showContext, setShowContext] = useState(!!orderId);
  const [thread, setThread] = useState([
    {
      from: "agent",
      text: "Hi! I'm here to help. What can I do for you today?",
      time: "Just now",
    },
  ]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [thread, typing]);

  const respond = (userText) => {
    setTyping(true);
    const key = userText.trim().toLowerCase();
    const reply = CANNED_RESPONSES[key] || defaultReply;
    setTimeout(() => {
      setTyping(false);
      setThread((prev) => [
        ...prev,
        { from: "agent", text: reply, time: "Just now" },
      ]);
    }, 900);
  };

  const sendMessage = (text) => {
    const value = (text ?? draft).trim();
    if (!value) return;
    setThread((prev) => [
      ...prev,
      { from: "me", text: value, time: "Just now" },
    ]);
    setDraft("");
    respond(value);
  };

  return { bg, border, draft, fg, main, orderId, scrollRef, sendMessage, setDraft, setShowContext, showContext, thread, typing };
}
