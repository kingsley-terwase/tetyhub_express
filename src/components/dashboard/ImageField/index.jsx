import { useRef, useState } from "react";
import { useColor } from "@/contexts/color";
import { Box, Stack, Typography } from "@mui/material";
import { ArrowUpload24Regular } from "@fluentui/react-icons";
import { radius, palette } from "@/lib/theme";
import { fileToBase64 } from "@/Hooks/products/fileToBase64";

/* ───────────────────────────── ImageField ───────────────────────────── */

const MAX_MB = 4;

/** Upload box that hands the parent a base64 data URL (what the API expects). `round` = avatar style. */
export function ImageField({ label, value, onChange, helper, round = false, accept = "image/*", size = 96 }) {
  const { fg, border, bg } = useColor();
  const input = useRef(null);
  const [error, setError] = useState("");

  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > MAX_MB * 1024 * 1024) return setError(`Please choose a file under ${MAX_MB}MB.`);
    setError("");
    onChange?.(await fileToBase64(file), file);
  };

  return (
    <Box>
      {label && <Typography sx={{ mb: 0.75, fontSize: 13, fontWeight: 600, color: fg.primary }}>{label}</Typography>}
      <Stack direction="row" alignItems="center" gap={2}>
        <Box onClick={() => input.current?.click()} sx={{ width: size, height: size, flexShrink: 0, cursor: "pointer", overflow: "hidden", borderRadius: round ? "50%" : radius[4], border: `1px dashed ${border.primary}`, backgroundColor: bg.secondary, display: "grid", placeItems: "center", color: palette.primary, "&:hover": { borderColor: palette.primary } }}>
          {value ? <Box component="img" src={value} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <ArrowUpload24Regular style={{ fontSize: 26 }} />}
        </Box>
        <Box>
          <Typography onClick={() => input.current?.click()} sx={{ fontSize: 13.5, fontWeight: 700, color: palette.primary, cursor: "pointer" }}>{value ? "Change file" : "Choose file"}</Typography>
          <Typography sx={{ fontSize: 12.5, color: error ? palette.danger : fg.tertiary }}>{error || helper || `JPG or PNG, up to ${MAX_MB}MB`}</Typography>
        </Box>
        <input ref={input} hidden type="file" accept={accept} onChange={pick} />
      </Stack>
    </Box>
  );
}

export default ImageField;
