import { Typography } from "@mui/material";
import { useColor } from "@/contexts/color";
import FormModal from "../FormModal";

/**
 * Confirmation for any non-delete action ("Mark all as read", "Cancel subscription", "Accept transfer"…).
 * For deletions keep using <ConfirmDeleteModal>.
 */
export default function ConfirmActionModal({ open, onClose, onConfirm, title, description, confirmLabel = "Confirm", tone = "primary", busy = false, children }) {
  const { fg } = useColor();
  return (
    <FormModal open={open} onClose={onClose} onSubmit={onConfirm} title={title} submitLabel={confirmLabel} tone={tone} busy={busy}>
      {description && <Typography sx={{ fontSize: 14.5, color: fg.secondary, lineHeight: 1.65 }}>{description}</Typography>}
      {children}
    </FormModal>
  );
}
