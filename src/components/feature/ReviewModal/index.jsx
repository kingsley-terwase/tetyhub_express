import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Star24Filled, Star24Regular } from "@fluentui/react-icons";
import FormModal from "../FormModal";
import { FieldInput } from "@/components/dashboard";
import { useCreateReview } from "@/Hooks/engagement";
import { useColor } from "@/contexts/color";
import { palette } from "@/lib/theme";

const LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

/**
 * Rate a product or a service. POST /reviews/{kind}/:id/create
 * @param {{ open: boolean, onClose: () => void, kind: "product"|"service", id: number|string, name?: string, onDone?: () => void }} p
 */
export default function ReviewModal(props) {
  // Body mounts only while open, so every opening starts with a blank form.
  return props.open ? <ReviewBody {...props} /> : null;
}

function ReviewBody({ open, onClose, kind, id, name, onDone }) {
  const { fg } = useColor();
  const { run, busy } = useCreateReview();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const submit = async () => {
    if (await run({ kind, id, rating, comment: comment.trim() })) { onDone?.(); onClose(); }
  };

  return (
    <FormModal open={open} onClose={onClose} onSubmit={submit} busy={busy} disabled={!rating} title="Write a review" caption={name} submitLabel="Submit review">
      <Box>
        <Typography sx={{ mb: 0.75, fontSize: 13, fontWeight: 600, color: fg.primary }}>Your rating</Typography>
        <Stack direction="row" alignItems="center" gap={0.5}>
          {[1, 2, 3, 4, 5].map((n) => {
            const Icon = n <= rating ? Star24Filled : Star24Regular;
            return <Box key={n} component="button" type="button" aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => setRating(n)} sx={{ border: 0, background: "none", cursor: "pointer", p: 0.25, color: palette.warning }}><Icon style={{ fontSize: 32 }} /></Box>;
          })}
          {rating > 0 && <Typography sx={{ ml: 1, fontSize: 13.5, fontWeight: 600, color: fg.secondary }}>{LABELS[rating]}</Typography>}
        </Stack>
      </Box>
      <FieldInput label="Your review" multiline rows={4} value={comment} onChange={setComment} placeholder="What did you like or dislike? Be specific — it helps other buyers." />
    </FormModal>
  );
}
