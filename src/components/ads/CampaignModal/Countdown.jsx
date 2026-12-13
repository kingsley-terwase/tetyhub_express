import { useEffect, useState } from "react";

const pad = (n) => String(n).padStart(2, "0");

/** d / h / m / s boxes counting down to `to` (ISO). */
export default function Countdown({ to }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const left = Math.max(0, new Date(to).getTime() - now);
  const parts = [["d", Math.floor(left / 864e5)], ["h", Math.floor((left % 864e5) / 36e5)], ["m", Math.floor((left % 36e5) / 6e4)], ["s", Math.floor((left % 6e4) / 1e3)]];
  return (
    <div className="thm__count" role="timer" aria-label="Time left on this offer">
      {parts.map(([k, v]) => <span key={k}><b>{pad(v)}</b><small>{{ d: "days", h: "hrs", m: "min", s: "sec" }[k]}</small></span>)}
    </div>
  );
}
