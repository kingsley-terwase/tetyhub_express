import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Star24Filled, Star24Regular } from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth";
import { useColor } from "@/contexts/color";
import { palette, radius, typefaces } from "@/lib/theme";

/** Star picker + comment box. Guests are sent to /login. */
export default function ReviewForm({ onSubmit }) {
  const navigate = useNavigate();
  const { bg, fg, border } = useColor();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!isAuthenticated) return navigate("/login");
    setBusy(true);
    const ok = await onSubmit({ rating, comment });
    setBusy(false);
    if (ok) { setRating(0); setComment(""); }
    return undefined;
  };

  return (
    <Stack gap={1.5} sx={{ p: 2.5, borderRadius: radius[8], backgroundColor: bg.secondary, border: `1px solid ${border.secondary}` }}>
      <Typography sx={{ fontFamily: typefaces.display, fontWeight: 900, color: fg.primary }}>Write a review</Typography>
      <Stack direction="row" gap={0.5}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Box key={n} component="button" type="button" aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => setRating(n)} sx={{ border: 0, background: "none", cursor: "pointer", color: palette.accent, transition: "transform .15s", "&:hover": { transform: "scale(1.2)" } }}>
            {n <= rating ? <Star24Filled style={{ fontSize: 30 }} /> : <Star24Regular style={{ fontSize: 30 }} />}
          </Box>
        ))}
      </Stack>
      <Box component="textarea" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share what you liked (or didn't)…" sx={{ p: 1.5, resize: "vertical", fontFamily: typefaces.body, fontSize: 15, color: fg.primary, borderRadius: radius[5], backgroundColor: bg.tertiary, border: `1px solid ${border.primary}`, outlineColor: palette.accent }} />
      <Box component="button" type="button" disabled={busy || rating === 0 || comment.trim().length < 3} onClick={submit} sx={{ alignSelf: "flex-start", px: 3, py: 1.1, cursor: "pointer", border: 0, borderRadius: radius.full, fontFamily: typefaces.display, fontWeight: 800, color: "#fff", backgroundColor: palette.primary, "&:disabled": { opacity: 0.5, cursor: "not-allowed" } }}>{busy ? "Sending…" : "Submit review"}</Box>
    </Stack>
  );
}
