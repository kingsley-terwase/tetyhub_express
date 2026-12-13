const COLORS = ["var(--ad-pop)", "#fff", "var(--ad-c)", "#FFD84D"];
const PIECES = Array.from({ length: 22 }, (_, i) => ({ l: `${(i * 4.7 + 3) % 96}%`, d: `${(i % 7) * 0.12}s`, x: `${((i * 37) % 90) - 45}px`, r: `${(i * 53) % 360 + 180}deg`, c: COLORS[i % COLORS.length] }));

/** One short burst when the popup opens (CSS only, disabled for reduced-motion). */
export default function Confetti() {
  return (
    <div className="thm__confetti" aria-hidden="true">
      {PIECES.map((p, i) => <i key={i} style={{ "--l": p.l, "--d": p.d, "--x": p.x, "--r": p.r, "--c": p.c }} />)}
    </div>
  );
}
