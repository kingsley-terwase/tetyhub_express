// @ts-nocheck

import { radiusTokens, palette } from "@/lib/theme";
import { Dialog, Box, DialogTitle, Typography, IconButton, DialogContent, Stack, InputBase, Switch, DialogActions, Button } from "@mui/material";
import { Dismiss24Regular } from "@fluentui/react-icons";
import ScopePicker from "./ScopePicker";
import { useAdminTypeModal } from "./useAdminTypeModal";

export default function AdminTypeModal({ open, onClose, onSaved, editingType }) {
  const { adminType, bg, border, description, fg, fieldSx, handleSubmit, isEditing, isSystem, loading, main, resource, scope, setAdminType, setDescription, setResource, setScope, setStatus, status } = useAdminTypeModal({ open, onClose, onSaved, editingType });

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
            <Box component="form" onSubmit={handleSubmit}>
                <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Typography sx={{ fontSize: 16, fontWeight: 800, color: fg.primary }}>
                        {isEditing ? "Edit Admin Role" : "New Admin Role"}
                    </Typography>
                    <IconButton onClick={onClose} size="small">
                        <Dismiss24Regular style={{ fontSize: 18, color: fg.secondary }} />
                    </IconButton>
                </DialogTitle>

                <DialogContent>
                    <Stack gap={1.8} sx={{ pt: 0.5 }}>
                        {isSystem && (
                            <Typography sx={{ fontSize: 11.5, color: palette.warning, backgroundColor: "#F2A93D1a", borderRadius: 1, px: 1.2, py: 0.7 }}>
                                This is a system-defined role. Resource and scope are locked and can't be changed.
                            </Typography>
                        )}

                        <Stack gap={0.6}>
                            <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>
                                Role name
                            </Typography>
                            <Box sx={fieldSx(false)}>
                                <InputBase
                                    fullWidth
                                    value={adminType}
                                    onChange={(e) => setAdminType(e.target.value)}
                                    placeholder="e.g. support, products"
                                    sx={{ fontSize: 15, color: fg.primary }}
                                />
                            </Box>
                        </Stack>

                        <Stack gap={0.6}>
                            <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>
                                Resource
                            </Typography>
                            <Box sx={fieldSx(isSystem)}>
                                <InputBase
                                    fullWidth
                                    disabled={isSystem}
                                    value={resource}
                                    onChange={(e) => setResource(e.target.value)}
                                    placeholder="e.g. users, orders, payments"
                                    sx={{ fontSize: 15, color: fg.primary }}
                                />
                            </Box>
                            <Typography sx={{ fontSize: 11, color: fg.tertiary }}>
                                The specific resource this role grants access to.
                            </Typography>
                        </Stack>

                        <Stack gap={0.6}>
                            <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>
                                Description
                            </Typography>
                            <Box sx={fieldSx(false)}>
                                <InputBase
                                    fullWidth
                                    multiline
                                    minRows={2}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="What does this role manage?"
                                    sx={{ fontSize: 14, color: fg.primary }}
                                />
                            </Box>
                        </Stack>

                        <Stack gap={0.6}>
                            <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>
                                Scope
                            </Typography>
                            <ScopePicker
                                value={scope}
                                onChange={setScope}
                                disabled={isSystem}
                                border={border}
                                fg={fg}
                                main={main}
                                bg={bg}
                            />
                        </Stack>

                        <Stack direction="row" alignItems="center" justifyContent="space-between">
                            <Stack>
                                <Typography sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}>
                                    Active
                                </Typography>
                                <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
                                    Inactive roles can't be assigned to new admins.
                                </Typography>
                            </Stack>
                            <Switch
                                checked={status}
                                onChange={(e) => setStatus(e.target.checked)}
                                sx={{
                                    "& .MuiSwitch-switchBase.Mui-checked": { color: main.primary },
                                    "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: main.primary },
                                }}
                            />
                        </Stack>
                    </Stack>
                </DialogContent>

                <DialogActions sx={{ px: 3, pb: 2.5 }}>
                    <Button onClick={onClose} sx={{ textTransform: "none", color: fg.secondary }}>
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={loading || !adminType.trim() || !resource.trim()}
                        sx={{
                            backgroundColor: main.primary,
                            textTransform: "none",
                            fontWeight: 700,
                            borderRadius: radiusTokens.md,
                            px: 2.4,
                        }}
                    >
                        {loading ? "Saving..." : isEditing ? "Save changes" : "Create role"}
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
}
