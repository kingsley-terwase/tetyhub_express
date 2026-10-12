// @ts-nocheck
import { Box } from "@mui/material";
import { drift } from "../data";

export default function AuthLeftPanelPart1({ main }) {
  return (
    <>
    {/* Dot-grid texture — quiet, on-brand backdrop instead of a stock photo */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          {/* Two soft drifting glows — brand blue and amber, low opacity */}
          <Box
            sx={{
              position: "absolute",
              top: "-15%",
              left: "-10%",
              width: 420,
              height: 420,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${main.primary}33 0%, transparent 70%)`,
              animation: `${drift} 12s ease-in-out infinite`,
              "@media (prefers-reduced-motion: reduce)": { animation: "none" },
            }}
          />
          {/* <Box
            sx={{
              position: "absolute",
              bottom: "-15%",
              right: "-10%",
              width: 380,
              height: 380,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${AMBER}26 0%, transparent 70%)`,
              animation: `${drift2} 14s ease-in-out infinite`,
              "@media (prefers-reduced-motion: reduce)": { animation: "none" },
            }}
          /> */}
    
          {/* Header row: wordmark + live indicator */}
    </>
  );
}
