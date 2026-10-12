// @ts-nocheck
import { Box } from "@mui/material";
import { ChevronUp24Filled } from "@fluentui/react-icons";

export default function BackToTop({ main, showBackToTop }) {
  return (
    showBackToTop && (
      <Box
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        sx={{
          position: "fixed",
          bottom: 28,
          right: 28,
          width: 44,
          height: 44,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: main.primary,
          cursor: "pointer",
          boxShadow: "0 8px 20px -6px rgba(0,0,0,0.35)",
          zIndex: 10,
        }}
      >
        <ChevronUp24Filled style={{ fontSize: 20, color: "#fff" }} />
      </Box>
    )
  );
}
