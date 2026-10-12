import { useEffect, useState } from "react";
import { Box, Stack } from "@mui/material";
import { Chat24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { identity } from "@/config/brand";
import { palette } from "@/lib/theme";
import { STRIP_MESSAGES } from "./data";

/** Slim brand strip above the header: rotating trust messages + quick links. */
export default function TopStrip() {
  const navigate = useNavigate();
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setI((n) => (n + 1) % STRIP_MESSAGES.length), 3800);
    return () => window.clearInterval(t);
  }, []);

  return (
    <Box sx={{ color: "#fff", fontSize: 13, fontWeight: 600, backgroundColor: palette.primaryDark }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ maxWidth: 1400, mx: "auto", px: { xs: 2, md: 4 }, height: 36 }}>
        <Box component="button" type="button" onClick={() => navigate("/sell")} sx={{ display: { xs: "none", md: "block" }, border: 0, background: "none", cursor: "pointer", color: palette.accent, fontWeight: 800, fontFamily: "inherit", fontSize: 13 }}>
          Sell on TetyHub
        </Box>
        <Box key={i} className="th-slide-up" sx={{ flexGrow: 1, textAlign: { xs: "left", md: "center" } }}>{STRIP_MESSAGES[i]}</Box>
        <Box component="a" href={`https://wa.me/${identity.whatsapp}`} target="_blank" rel="noreferrer" sx={{ display: { xs: "none", sm: "inline-flex" }, alignItems: "center", gap: 0.75, color: "#fff", textDecoration: "none", "&:hover": { color: palette.accent } }}>
          <Chat24Regular style={{ fontSize: 16 }} /> WhatsApp support
        </Box>
      </Stack>
    </Box>
  );
}
