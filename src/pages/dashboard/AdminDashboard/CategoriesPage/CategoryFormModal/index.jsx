// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useCreateCategory, useUpdateCategory } from "@/Hooks/categories";
import { useState, useEffect } from "react";
import { radiusTokens } from "@/lib/theme";
import { Dialog, Box, DialogTitle, Typography, IconButton, DialogContent, Stack, InputBase, Switch, DialogActions, Button } from "@mui/material";
import { Dismiss24Regular } from "@fluentui/react-icons";
import ImageUploadField from "./ImageUploadField";
import TypePicker from "./TypePicker";

export default function CategoryFormModal({ open, onClose, onSaved, editingCategory }) {
    const { fg, bg, border, main } = useColor();
    const { createCategory, loading: creating } = useCreateCategory();
    const { updateCategory, loading: updating } = useUpdateCategory();

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState(true);
    const [type, setType] = useState("product");
    const [imageFile, setImageFile] = useState(null);

    const isEditing = Boolean(editingCategory);
    const loading = creating || updating;

    useEffect(() => {
        if (open) {
            setName(editingCategory?.name || "");
            setDescription(editingCategory?.description || "");
            setStatus(editingCategory?.status ?? true);
            setType(editingCategory?.type || "product");
            setImageFile(null);
        }
    }, [open, editingCategory]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = isEditing
            ? await updateCategory(editingCategory.id, { name, description, status, type, imageFile })
            : await createCategory({ name, description, type, imageFile });

        if (result.success) {
            onSaved?.();
            onClose();
        }
    };

    const fieldSx = {
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.sm ?? 8,
        px: 1.4,
        py: 1,
        mt: 0.3,
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
            <Box component="form" onSubmit={handleSubmit}>
                <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Typography sx={{ fontSize: 16, fontWeight: 800, color: fg.primary }}>
                        {isEditing ? "Edit Category" : "New Category"}
                    </Typography>
                    <IconButton onClick={onClose} size="small">
                        <Dismiss24Regular style={{ fontSize: 18, color: fg.secondary }} />
                    </IconButton>
                </DialogTitle>

                <DialogContent>
                    <Stack gap={1.8} sx={{ pt: 0.5 }}>
                        <ImageUploadField
                            existingImageUrl={editingCategory?.image}
                            onChange={setImageFile}
                            border={border}
                            fg={fg}
                            main={main}
                        />

                        <Stack gap={0.6}>
                            <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>Name</Typography>
                            <Box sx={fieldSx}>
                                <InputBase
                                    fullWidth
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g. Electronics"
                                    sx={{ fontSize: 15, color: fg.primary }}
                                />
                            </Box>
                        </Stack>

                        <Stack gap={0.6}>
                            <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>Description</Typography>
                            <Box sx={fieldSx}>
                                <InputBase
                                    fullWidth
                                    multiline
                                    minRows={2}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="What belongs in this category?"
                                    sx={{ fontSize: 14, color: fg.primary }}
                                />
                            </Box>
                        </Stack>

                        <Stack gap={0.6}>
                            <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>Type</Typography>
                            <TypePicker value={type} onChange={setType} border={border} fg={fg} main={main} bg={bg} />
                        </Stack>

                        {isEditing && (
                            <Stack direction="row" alignItems="center" justifyContent="space-between">
                                <Typography sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}>Active</Typography>
                                <Switch
                                    checked={status}
                                    onChange={(e) => setStatus(e.target.checked)}
                                    sx={{
                                        "& .MuiSwitch-switchBase.Mui-checked": { color: main.primary },
                                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: main.primary },
                                    }}
                                />
                            </Stack>
                        )}
                    </Stack>
                </DialogContent>

                <DialogActions sx={{ px: 3, pb: 2.5 }}>
                    <Button onClick={onClose} sx={{ textTransform: "none", color: fg.secondary }}>
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={loading || !name.trim() || (!isEditing && !imageFile)}
                        sx={{ backgroundColor: main.primary, textTransform: "none", fontWeight: 700, borderRadius: radiusTokens.md, px: 2.4 }}
                    >
                        {loading ? "Saving..." : isEditing ? "Save changes" : "Create category"}
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
}
