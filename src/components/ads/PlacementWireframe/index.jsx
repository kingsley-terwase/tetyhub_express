import { useColor } from "@/contexts/color";
import { palette } from "@/lib/theme";

/** Page skeletons on a 120 × 80 canvas: [x, y, w, h, kind]. kind: h = header, b = block, t = text line. */
const PAGES = {
  home: [[0, 4, 120, 8, "h"], [6, 15, 108, 16, "b"], [6, 33, 108, 6, "t"], [6, 42, 24, 6, "t"], [6, 50, 108, 12, "b"], [6, 64, 108, 6, "t"], [6, 72, 52, 6, "b"], [62, 72, 52, 6, "b"]],
  category: [[0, 4, 120, 8, "h"], [6, 15, 108, 8, "b"], [6, 26, 20, 18, "t"], [30, 26, 84, 8, "t"], [30, 38, 20, 16, "b"], [52, 38, 20, 16, "b"], [74, 38, 20, 16, "b"], [96, 38, 18, 16, "b"], [30, 58, 20, 16, "b"], [52, 58, 20, 16, "b"], [74, 58, 20, 16, "b"], [96, 58, 18, 16, "b"]],
  product: [[0, 4, 120, 8, "h"], [6, 16, 54, 52, "b"], [66, 16, 48, 6, "t"], [66, 26, 30, 5, "t"], [66, 34, 48, 4, "t"], [66, 66, 48, 8, "t"]],
  list: [[0, 4, 120, 8, "h"], [6, 14, 108, 12, "b"], [6, 43, 34, 16, "b"], [44, 43, 34, 16, "b"], [82, 43, 32, 16, "b"], [6, 62, 34, 14, "b"], [44, 62, 34, 14, "b"], [82, 62, 32, 14, "b"]],
  cart: [[0, 4, 120, 8, "h"], [6, 16, 70, 10, "b"], [6, 28, 70, 10, "b"], [6, 40, 70, 10, "b"], [82, 16, 32, 36, "t"], [6, 66, 108, 8, "t"]],
  dash: [[0, 4, 24, 76, "h"], [30, 8, 84, 8, "t"], [30, 30, 40, 14, "b"], [74, 30, 40, 14, "b"], [30, 48, 84, 26, "b"]],
};

/** Tiny diagram of the page with the ad spot highlighted — shown to advertisers when picking a placement. */
export default function PlacementWireframe({ wire, box, height = 78 }) {
  const { bg, border } = useColor();
  const shapes = PAGES[wire] ?? PAGES.home;
  return (
    <svg viewBox="0 0 120 80" style={{ width: "100%", height, display: "block", borderRadius: 8, background: bg.secondary, border: `1px solid ${border.secondary}` }} aria-hidden="true">
      {shapes.map(([x, y, w, h, k], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={k === "h" ? 0 : 1.6} fill={k === "h" ? palette.primary : border.primary} opacity={k === "h" ? 0.85 : 0.9} />)}
      {box && (
        <rect x={box[0]} y={box[1]} width={box[2]} height={box[3]} rx="2" fill={palette.accent} opacity=".92" stroke="#fff" strokeWidth=".8">
          <animate attributeName="opacity" values=".6;1;.6" dur="2.2s" repeatCount="indefinite" />
        </rect>
      )}
    </svg>
  );
}
