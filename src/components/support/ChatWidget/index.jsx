import { useState } from "react";
import { Box } from "@mui/material";
import { Chat24Filled, Dismiss24Regular } from "@fluentui/react-icons";
import { palette, shadowColors } from "@/lib/theme";
import { useColor } from "@/contexts/color";
import ChatPanel from "./ChatPanel";

/** Floating support chat — mounted once in App.jsx, visible on every page. */
export default function ChatWidget() {
  const { theme } = useColor();
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && <ChatPanel onClose={() => setOpen(false)} />}
      <Box
        component="button"
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close support chat" : "Open support chat"}
        className={open ? "" : "th-pulse-ring"}
        sx={{
          position: "fixed", zIndex: 1301, right: { xs: 16, md: 24 }, bottom: { xs: 16, md: 24 },
          width: 60, height: 60, border: 0, cursor: "pointer", borderRadius: "50%",
          display: "grid", placeItems: "center", color: "#fff", backgroundColor: palette.accent,
          boxShadow: shadowColors[theme].lg, transition: "transform .25s ease",
          "&:hover": { transform: "scale(1.08) rotate(-4deg)" },
        }}
      >
        {open ? <Dismiss24Regular style={{ fontSize: 26 }} /> : <Chat24Filled style={{ fontSize: 28 }} />}
        {!open && (
          <Box sx={{ position: "absolute", top: 2, right: 2, width: 16, height: 16, borderRadius: "50%", backgroundColor: palette.hot ?? palette.danger, border: "2px solid #fff", fontSize: 0 }} />
        )}
      </Box>
    </>
  );
}
