import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Camera24Regular, CheckmarkCircle20Filled, Warning20Filled } from "@fluentui/react-icons";
import ModalLayout from "@/layouts/ModalLayout";
import ActionButton from "../ActionButton";
import { useColor } from "@/contexts/color";
import { palette, radius } from "@/lib/theme";
import Stage from "./Stage";

const COPY = {
  selfie: { title: "Take a selfie", hint: "Centre your face in the oval, look straight at the camera and use good light. Remove glasses and hats." },
  document: { title: "Photograph your document", hint: "Lay it flat, fill the frame, and make sure every corner and all the text is sharp." },
};

/**
 * KYC photo field — live camera only. There is deliberately no upload option: every image is a
 * fresh capture, which is what identity checks need. value = JPEG data URL (same shape the API already takes).
 */
export default function LiveCapture({ label, value, onChange, kind = "document", helper, title }) {
  const { fg, border, bg } = useColor();
  const [open, setOpen] = useState(false);
  const [shot, setShot] = useState(null);
  const copy = COPY[kind];
  const dark = shot && shot.brightness < 55;
  const close = () => { setOpen(false); setShot(null); };
  const use = () => { onChange(shot.dataUrl, { capturedAt: new Date().toISOString(), live: true }); close(); };

  return (
    <Box>
      {label && <Typography sx={{ mb: 0.75, fontSize: 13, fontWeight: 600, color: fg.primary }}>{label}</Typography>}
      <Stack direction="row" alignItems="center" gap={2}>
        <Box component="button" type="button" onClick={() => setOpen(true)} aria-label={value ? `Retake ${label}` : `Open camera for ${label}`} sx={{ width: kind === "selfie" ? 96 : 132, height: 96, flexShrink: 0, p: 0, cursor: "pointer", overflow: "hidden", borderRadius: kind === "selfie" ? "50%" : radius[4], border: `1px dashed ${value ? palette.success : border.primary}`, backgroundColor: bg.secondary, display: "grid", placeItems: "center", color: palette.primary, "&:hover": { borderColor: palette.primary } }}>
          {value ? <Box component="img" src={value} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <Camera24Regular style={{ fontSize: 28 }} />}
        </Box>
        <Box>
          <Typography onClick={() => setOpen(true)} sx={{ fontSize: 13.5, fontWeight: 700, color: palette.primary, cursor: "pointer" }}>{value ? "Retake photo" : "Open camera"}</Typography>
          {value ? <Stack direction="row" alignItems="center" gap={0.5} sx={{ fontSize: 12.5, color: palette.success, fontWeight: 600 }}><CheckmarkCircle20Filled style={{ fontSize: 15 }} />Captured live</Stack> : <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>{helper || "Taken with your camera. Uploads aren't accepted."}</Typography>}
        </Box>
      </Stack>
      <ModalLayout open={open} onClose={close} round={8} width={{ xs: "96%", sm: "640px" }} py={4} px={5} title={title || copy.title}
        actionSlot={shot ? (<><ActionButton variant="outline" onClick={() => setShot(null)}>Retake</ActionButton><ActionButton onClick={use}>Use this photo</ActionButton></>) : <ActionButton variant="outline" onClick={close}>Cancel</ActionButton>}>
        {shot ? (
          <Stack alignItems="center" gap={1.5}>
            <Box component="img" src={shot.dataUrl} alt="Your photo" sx={{ width: "100%", maxWidth: kind === "selfie" ? 340 : 560, borderRadius: "16px" }} />
            {dark ? <Stack direction="row" gap={1} alignItems="center" sx={{ fontSize: 13.5, color: fg.primary }}><Warning20Filled style={{ color: palette.warning }} />It looks dark. Move somewhere brighter and retake for a faster approval.</Stack> : <Typography sx={{ fontSize: 13.5, color: fg.secondary }}>Is everything clear and readable? If not, retake it.</Typography>}
          </Stack>
        ) : <Stage kind={kind} hint={copy.hint} onShot={setShot} />}
      </ModalLayout>
    </Box>
  );
}
