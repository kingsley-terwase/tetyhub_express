import { useId } from "react";
import { Box } from "@mui/material";
import ModalLayout from "@/layouts/ModalLayout";
import ActionButton from "@/components/dashboard/ActionButton";
import { MODAL_WIDTH } from "./modalWidth";

/**
 * The one form modal. Header + scrolling body + Cancel / Submit footer, Enter submits.
 * @param {Object} p
 * @param {boolean} p.open
 * @param {() => void} p.onClose
 * @param {() => void} [p.onSubmit]
 * @param {string} p.title
 * @param {string} [p.caption]
 * @param {string} [p.submitLabel]
 * @param {boolean} [p.busy]
 * @param {boolean} [p.disabled]
 * @param {"primary"|"danger"} [p.tone]
 * @param {"md"|"lg"} [p.size]
 * @param {React.ReactNode} [p.extraActions]
 * @param {React.ReactNode} [p.children]
 */
export default function FormModal({ open, onClose, onSubmit, title, caption, submitLabel = "Save", busy = false, disabled = false, tone = "primary", size = "md", extraActions, children }) {
  const formId = useId();
  const submit = (e) => {
    e.preventDefault();
    if (!busy && !disabled) onSubmit?.();
  };
  return (
    <ModalLayout
      open={open}
      onClose={busy ? () => {} : onClose}
      title={title}
      caption={caption}
      round={8}
      width={MODAL_WIDTH[size]}
      py={5}
      px={5}
      actionSlot={
        <>
          {extraActions}
          <ActionButton variant="outline" onClick={onClose} disabled={busy}>Cancel</ActionButton>
          {onSubmit && (
            <ActionButton variant={tone === "danger" ? "danger" : "primary"} type="submit" form={formId} disabled={busy || disabled}>
              {busy ? "Please wait…" : submitLabel}
            </ActionButton>
          )}
        </>
      }
    >
      <Box component="form" id={formId} onSubmit={submit} noValidate sx={{ display: "grid", gap: 2 }}>
        {children}
      </Box>
    </ModalLayout>
  );
}
