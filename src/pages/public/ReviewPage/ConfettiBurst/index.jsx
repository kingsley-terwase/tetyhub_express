// @ts-nocheck
import { useMemo } from "react";
import { Box } from "@mui/material";
import { CONFETTI_COLORS, confettiFly } from "../data";

// Fires once on mount: a burst of small colored pieces flying outward, then gone.
function ConfettiBurst() {
  const particles = useMemo(
    () =>
      Array.from({ length: 26 }).map((_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const distance = 90 + Math.random() * 90;
        return {
          id: i,
          tx: Math.cos(angle) * distance,
          ty: Math.sin(angle) * distance - 20,
          rot: Math.random() * 720 - 360,
          delay: Math.random() * 0.12,
          duration: 700 + Math.random() * 400,
          size: 5 + Math.random() * 5,
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          round: i % 2 === 0,
        };
      }),
    [],
  );

  return (
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "visible",
      }}
    >
      {particles.map((p) => (
        <Box
          key={p.id}
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: p.size,
            height: p.size,
            marginTop: -p.size / 2,
            marginLeft: -p.size / 2,
            backgroundColor: p.color,
            borderRadius: p.round ? "50%" : "2px",
            "--tx": `${p.tx}px`,
            "--ty": `${p.ty}px`,
            "--rot": `${p.rot}deg`,
            animation: `${confettiFly} ${p.duration}ms ease-out ${p.delay}s forwards`,
          }}
        />
      ))}
    </Box>
  );
}

export default ConfettiBurst;
