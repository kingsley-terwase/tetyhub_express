import { useRef, useState } from "react";
import { Box, LinearProgress, Stack, Typography } from "@mui/material";
import { ArrowUpload24Regular, CheckmarkCircle24Filled, Document24Regular } from "@fluentui/react-icons";
import { radiusTokens } from "@/lib/theme";

/** Drag-and-drop / click-to-pick zone. Shows upload progress and the chosen file. */
export default function FileDrop({ accept, title, hint, file, meta, progress, error, onPick, colors }) {
  const { fg, border, main } = colors;
  const input = useRef(null);
  const [over, setOver] = useState(false);
  const pick = (f) => f && onPick(f);
  const uploading = progress != null && progress < 100;
  return (
    <Box>
      <Box role="button" tabIndex={0} onClick={() => input.current?.click()} onKeyDown={(e) => e.key === "Enter" && input.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files?.[0]); }}
        sx={{ cursor: "pointer", textAlign: "center", p: 2.5, borderRadius: radiusTokens.md, border: `2px dashed ${error ? "#d92d20" : over || file ? main.primary : border.primary}`, backgroundColor: over ? `${main.primary}10` : "transparent", transition: "all .2s" }}>
        <input ref={input} type="file" accept={accept} hidden onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
        {file ? (
          <Stack direction="row" alignItems="center" gap={1.4} sx={{ textAlign: "left" }}>
            {uploading ? <Document24Regular style={{ fontSize: 30, color: main.primary }} /> : <CheckmarkCircle24Filled style={{ fontSize: 30, color: "#12b76a" }} />}
            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
              <Typography noWrap sx={{ fontSize: 14, fontWeight: 800, color: fg.primary }}>{file.name}</Typography>
              <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{uploading ? "Uploading…" : meta} · click to replace</Typography>
              {uploading && <LinearProgress variant="determinate" value={progress} sx={{ mt: 0.8, height: 6, borderRadius: 3 }} />}
            </Box>
          </Stack>
        ) : (
          <Stack alignItems="center" gap={0.5}>
            <ArrowUpload24Regular style={{ fontSize: 30, color: main.primary }} />
            <Typography sx={{ fontSize: 14.5, fontWeight: 800, color: fg.primary }}>{title}</Typography>
            <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{hint}</Typography>
          </Stack>
        )}
      </Box>
      {error && <Typography sx={{ mt: 0.6, fontSize: 12.5, color: "#d92d20", fontWeight: 600 }}>{error}</Typography>}
    </Box>
  );
}
