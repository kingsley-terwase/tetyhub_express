import { useEffect, useState } from "react";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import { ArrowSync24Regular, Camera24Filled } from "@fluentui/react-icons";
import { ActionButton } from "@/components/dashboard";
import { palette } from "@/lib/theme";
import { useCamera } from "./useCamera";

/** Live viewfinder with a guide (face oval or ID frame), a shutter, and an optional 3-2-1 for selfies. */
export default function Stage({ kind, onShot, hint }) {
  const selfie = kind === "selfie";
  const [facing, setFacing] = useState(selfie ? "user" : "environment");
  const [videoRef, cam] = useCamera(facing);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!count) return undefined;
    const t = setTimeout(() => { if (count === 1) { const s = cam.snap(); if (s) onShot(s); setCount(0); } else setCount(count - 1); }, 900);
    return () => clearTimeout(t);
  }, [count, cam, onShot]);

  const shoot = () => { if (selfie) return setCount(3); const s = cam.snap(); if (s) onShot(s); };
  const mirror = selfie && facing === "user";

  return (
    <Stack gap={2} alignItems="center">
      <Box sx={{ position: "relative", width: "100%", maxWidth: selfie ? 380 : 560, aspectRatio: selfie ? "4 / 5" : "4 / 3", borderRadius: "18px", overflow: "hidden", backgroundColor: "#0B1B33" }}>
        <video ref={videoRef} playsInline muted autoPlay style={{ width: "100%", height: "100%", objectFit: "cover", transform: mirror ? "scaleX(-1)" : "none", display: cam.status === "live" ? "block" : "none" }} />
        {cam.status === "live" && (
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden="true">
            <defs><mask id={`m-${kind}`}><rect width="100" height="100" fill="#fff" />{selfie ? <ellipse cx="50" cy="46" rx="29" ry="34" fill="#000" /> : <rect x="8" y="16" width="84" height="68" rx="5" fill="#000" />}</mask></defs>
            <rect width="100" height="100" fill="rgba(5,12,30,.58)" mask={`url(#m-${kind})`} />
            {selfie ? <ellipse cx="50" cy="46" rx="29" ry="34" fill="none" stroke={palette.accent} strokeWidth=".7" strokeDasharray="3 2" vectorEffect="non-scaling-stroke" /> : <rect x="8" y="16" width="84" height="68" rx="5" fill="none" stroke={palette.accent} strokeWidth=".7" strokeDasharray="3 2" vectorEffect="non-scaling-stroke" />}
          </svg>
        )}
        {cam.status === "starting" && <Stack alignItems="center" justifyContent="center" gap={1.5} sx={{ position: "absolute", inset: 0, color: "#fff" }}><CircularProgress sx={{ color: palette.accent }} /><Typography sx={{ fontSize: 14 }}>Starting camera…</Typography></Stack>}
        {cam.status === "error" && <Stack alignItems="center" justifyContent="center" gap={1.5} sx={{ position: "absolute", inset: 0, p: 3, textAlign: "center", color: "#fff" }}><Typography sx={{ fontSize: 14.5, lineHeight: 1.55 }}>{cam.error}</Typography><ActionButton variant="accent" onClick={cam.retry}>Try again</ActionButton></Stack>}
        {count > 0 && <Box key={count} className="th-pop" sx={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 96, fontWeight: 900, color: "#fff", textShadow: "0 6px 30px rgba(0,0,0,.6)" }}>{count}</Box>}
      </Box>
      <Typography sx={{ fontSize: 13.5, textAlign: "center", maxWidth: 440 }}>{hint}</Typography>
      <Stack direction="row" alignItems="center" gap={2}>
        {cam.cameras > 1 && cam.status === "live" && <Box component="button" type="button" aria-label="Switch camera" onClick={() => setFacing(facing === "user" ? "environment" : "user")} sx={{ width: 46, height: 46, border: 0, borderRadius: "50%", cursor: "pointer", display: "grid", placeItems: "center", backgroundColor: "rgba(15,76,167,.1)", color: palette.primary }}><ArrowSync24Regular /></Box>}
        <Box component="button" type="button" aria-label={selfie ? "Take selfie in 3 seconds" : "Take photo"} disabled={cam.status !== "live" || count > 0} onClick={shoot} sx={{ width: 68, height: 68, border: `4px solid ${palette.primary}`, borderRadius: "50%", cursor: "pointer", display: "grid", placeItems: "center", color: "#fff", backgroundColor: palette.primary, opacity: cam.status === "live" ? 1 : 0.4, transition: "transform .15s", "&:active": { transform: "scale(.92)" } }}><Camera24Filled /></Box>
        {cam.cameras > 1 && cam.status === "live" && <Box sx={{ width: 46 }} />}
      </Stack>
    </Stack>
  );
}
