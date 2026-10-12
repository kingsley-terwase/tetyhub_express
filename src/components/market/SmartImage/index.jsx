import { useState } from "react";
import { Box } from "@mui/material";
import { Sparkle24Regular } from "@fluentui/react-icons";
import { alpha } from "@/config/brand";
import { gradients, palette } from "@/lib/theme";

/** Image with a branded fallback so a missing photo never shows a broken-image icon. */
export default function SmartImage({ src, alt, sx, imgSx, ratio = "1 / 1", className }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const show = src && !failed;
  return (
    <Box className={className} sx={{ position: "relative", overflow: "hidden", aspectRatio: ratio, background: gradients.brandSoft, ...sx }}>
      {!loaded && show && <Box className="th-shimmer" sx={{ position: "absolute", inset: 0 }} />}
      {show ? (
        <Box
          component="img" src={src} alt={alt} loading="lazy" draggable={false}
          onLoad={() => setLoaded(true)} onError={() => setFailed(true)}
          className="th-zoom-target"
          sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: loaded ? 1 : 0, transition: "opacity .4s ease", ...imgSx }}
        />
      ) : (
        <Box sx={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: alpha(palette.primary, 0.45), background: `linear-gradient(135deg, ${alpha(palette.primary, 0.1)}, ${alpha(palette.accent, 0.18)})` }}>
          <Sparkle24Regular style={{ fontSize: 40 }} />
        </Box>
      )}
    </Box>
  );
}
