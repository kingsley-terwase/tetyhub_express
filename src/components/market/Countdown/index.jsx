import { useEffect, useState } from "react";
import { Box, Stack } from "@mui/material";
import { Timer24Regular } from "@fluentui/react-icons";
import { typefaces } from "@/lib/theme";

const pad = (n) => String(n).padStart(2, "0");

/** Live hh:mm:ss countdown to `endsAt` (ms timestamp). */
export default function Countdown({ endsAt, tone = "#fff" }) {
  const [left, setLeft] = useState(Math.max(0, endsAt - Date.now()));

  useEffect(() => {
    const t = window.setInterval(() => setLeft(Math.max(0, endsAt - Date.now())), 1000);
    return () => window.clearInterval(t);
  }, [endsAt]);

  const s = Math.floor(left / 1000);
  const parts = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60];
  return (
    <Stack direction="row" alignItems="center" gap={0.75} sx={{ color: tone }}>
      <Timer24Regular style={{ fontSize: 22 }} />
      {parts.map((p, i) => (
        <Stack key={i} direction="row" alignItems="center" gap={0.75}>
          <Box key={`${i}-${p}`} className="th-pop" sx={{ minWidth: 34, px: 0.75, py: 0.4, textAlign: "center", borderRadius: 1.5, fontFamily: typefaces.display, fontWeight: 900, fontSize: 16, color: "#0B1B33", backgroundColor: "#fff" }}>
            {pad(p)}
          </Box>
          {i < 2 && <Box sx={{ fontWeight: 900 }}>:</Box>}
        </Stack>
      ))}
    </Stack>
  );
}
