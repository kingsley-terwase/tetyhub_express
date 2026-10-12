import { useCallback, useEffect, useRef, useState } from "react";
import { GREETING, answerFor } from "./data";

const initial = GREETING.map((text, i) => ({ id: `g${i}`, from: "bot", text }));

/** Chat state: messages, typing indicator and a scripted bot reply. */
export function useChat() {
  const [messages, setMessages] = useState(initial);
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing]);

  const send = useCallback((raw) => {
    const text = raw.trim();
    if (!text) return;
    setMessages((m) => [...m, { id: `u${Date.now()}`, from: "me", text }]);
    setTyping(true);
    const { reply, whatsapp } = answerFor(text);
    window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: `b${Date.now()}`, from: "bot", text: reply, whatsapp }]);
    }, 900 + Math.min(reply.length * 6, 1200));
  }, []);

  return { messages, typing, send, endRef };
}
