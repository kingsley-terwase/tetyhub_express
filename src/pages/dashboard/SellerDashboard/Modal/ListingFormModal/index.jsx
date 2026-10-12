// @ts-nocheck

import { ModalShell, GhostButton, PrimaryButton, ModalField } from "../../SellerUi";
import { Stack } from "@mui/material";

import { useListingFormModal } from "./useListingFormModal";
import ListingFormModalPart2 from "./ListingFormModalPart2";
import Category from "./Category";
import ListingFormModalPart1 from "./ListingFormModalPart1";

export default function ListingFormModal({
  open,
  onClose,
  initial,
  onSave,
  fg,
  bg,
  border,
  main,
}) {
  const { canSave, form, isEdit, setForm } = useListingFormModal({ open, onClose, initial, onSave, fg, bg, border, main });

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={isEdit ? "Edit listing" : "Add a new listing"}
      subtitle={isEdit ? form.title : "This goes live on TetyHub once saved."}
      bg={bg}
      fg={fg}
      border={border}
      maxWidth={520}
      footer={
        <>
          <Stack sx={{ flex: 1 }}>
            <GhostButton onClick={onClose} fg={fg} border={border} main={main}>
              Cancel
            </GhostButton>
          </Stack>
          <Stack sx={{ flex: 1 }}>
            <PrimaryButton
              disabled={!canSave}
              onClick={() => {
                onSave?.(form);
                onClose?.();
              }}
              main={main}
            >
              {isEdit ? "Save changes" : "Publish listing"}
            </PrimaryButton>
          </Stack>
        </>
      }
    >
      <ListingFormModalPart1 border={border} fg={fg} form={form} main={main} setForm={setForm} />

      <ModalField
        label="Title"
        value={form.title}
        onChange={(v) => setForm({ ...form, title: v })}
        placeholder={
          form.type === "Service"
            ? "e.g. Deep home window cleaning"
            : "e.g. Wireless noise-cancelling headphones"
        }
        fg={fg}
        border={border}
      />

      <Category border={border} fg={fg} form={form} main={main} setForm={setForm} />

      <ListingFormModalPart2 border={border} fg={fg} form={form} setForm={setForm} />

      <ModalField
        label="Description"
        value={form.description}
        onChange={(v) => setForm({ ...form, description: v })}
        placeholder="What's included, turnaround time, and anything a buyer should know."
        multiline
        minRows={3}
        fg={fg}
        border={border}
      />
    </ModalShell>
  );
}
