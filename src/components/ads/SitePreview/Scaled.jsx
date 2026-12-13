import { useEffect, useRef, useState } from "react";

/** Shows fixed-width content (like the 960px popup) shrunk to fit whatever width it is given. */
export default function Scaled({ baseWidth, children }) {
  const wrap = useRef(null);
  const inner = useRef(null);
  const [s, setS] = useState(1);
  const [h, setH] = useState(0);
  useEffect(() => {
    const measure = () => {
      const w = wrap.current?.clientWidth ?? baseWidth;
      const next = Math.min(1, w / baseWidth);
      setS(next); setH((inner.current?.offsetHeight ?? 0) * next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap.current); ro.observe(inner.current);
    return () => ro.disconnect();
  }, [baseWidth]);
  return (
    <div ref={wrap} style={{ width: "100%", height: h || undefined, overflow: "hidden" }}>
      <div ref={inner} style={{ width: baseWidth, transform: `scale(${s})`, transformOrigin: "top left" }}>{children}</div>
    </div>
  );
}
