import { Typography } from "@mui/material";
import { GhostButton, ModalShell, PrimaryButton } from "../SellerUi";

/** Confirm step before a book (and its PDF) is removed. */
export default function DeleteBookModal({ book, busy, onClose, onConfirm, colors }) {
  const { bg, fg, border, main } = colors;
  return (
    <ModalShell open={Boolean(book)} onClose={busy ? undefined : onClose} title="Delete this book?" subtitle="This can’t be undone." bg={bg} fg={fg} border={border}
      footer={<><GhostButton onClick={onClose} main={main} fg={fg} border={border}>Keep it</GhostButton><PrimaryButton disabled={busy} onClick={onConfirm} main={{ primary: "#d92d20" }}>{busy ? "Deleting…" : "Delete book"}</PrimaryButton></>}>
      <Typography sx={{ fontSize: 14, color: fg.secondary }}>
        “{book?.title}” and its uploaded PDF will be removed from TetyHub, and from every reader’s library.
      </Typography>
    </ModalShell>
  );
}
