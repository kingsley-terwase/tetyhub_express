// @ts-nocheck

import { Dialog, Box } from "@mui/material";

import { useServiceFormModal } from "./useServiceFormModal";
import StillNeeded from "./StillNeeded";
import Name from "./Name";
import ServiceFormModalPart1 from "./ServiceFormModalPart1";

export default function ServiceFormModal({
    open,
    onClose,
    onSaved,
    editingService,
}) {
  const { border, categories, currencies, fg, fieldSx, form, handleImageChange, handleSubmit, handleThumbnailChange, isEditing, isValid, loading, main, removeImage, set, subcategories, toggle, validationErrors } = useServiceFormModal({ open, onClose, onSaved, editingService });

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <Box component="form" onSubmit={handleSubmit}>
                <ServiceFormModalPart1 fg={fg} isEditing={isEditing} onClose={onClose} />

                <Name border={border} categories={categories} currencies={currencies} fg={fg} fieldSx={fieldSx} form={form} handleImageChange={handleImageChange} handleThumbnailChange={handleThumbnailChange} main={main} removeImage={removeImage} set={set} subcategories={subcategories} toggle={toggle} />

                <StillNeeded fg={fg} isEditing={isEditing} isValid={isValid} loading={loading} main={main} onClose={onClose} validationErrors={validationErrors} />
            </Box>
        </Dialog>
    );
}
