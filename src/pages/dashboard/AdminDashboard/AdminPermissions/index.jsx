// @ts-nocheck

import { Box, Stack, Typography, Button } from "@mui/material";
import { Info24Regular } from "@fluentui/react-icons";

import { radiusTokens } from "@/lib/theme";

import AdminInfoCard from "./AdminInfoCard";
import PermissionMatrix from "./PermissionMatrix";
import { useAdminPermissionsPage } from "./useAdminPermissionsPage";

export default function AdminPermissionsPage() {
  const { admin, bg, border, fg, grants, handleReset, handleSave, handleToggle, handleToggleColumn, isDirty, loading, main, saving } = useAdminPermissionsPage();

    return (
        <Box sx={{ pb: isDirty ? 10 : 0 }}>
            <Box sx={{ mb: 2.4 }}>
                <Typography sx={{ fontSize: { xs: 22, md: 26 }, fontWeight: 800, color: fg.primary }}>
                    Admin Permissions
                </Typography>
                <Typography sx={{ fontSize: 13, color: fg.secondary, mt: 0.4 }}>
                    Control exactly what this admin can view and change across TetyHub.
                </Typography>
            </Box>

            <Stack
                direction="row"
                gap={1}
                sx={{
                    px: 1.6,
                    py: 1.2,
                    borderRadius: 2,
                    backgroundColor: `${main.primary}12`,
                    border: `1px solid ${main.primary}33`,
                    mb: 2.4,
                }}
            >
                <Info24Regular style={{ fontSize: 16, color: main.primary, flexShrink: 0, marginTop: 2 }} />
                <Typography sx={{ fontSize: 12, color: fg.secondary }}>
                    Click any circle to toggle that permission. Click a column header (CREATE, READ, UPDATE,
                    DELETE) to switch it on or off for every resource at once. Nothing changes until you hit
                    Save.
                </Typography>
            </Stack>

            {loading ? (
                <Typography sx={{ fontSize: 13, color: fg.tertiary, textAlign: "center", py: 4 }}>
                    Loading permissions...
                </Typography>
            ) : !admin ? (
                <Typography sx={{ fontSize: 13, color: fg.tertiary, textAlign: "center", py: 4 }}>
                    Admin not found.
                </Typography>
            ) : (
                <>
                    <AdminInfoCard admin={admin} fg={fg} bg={bg} border={border} main={main} />
                    <PermissionMatrix
                        grants={grants}
                        onToggle={handleToggle}
                        onToggleColumn={handleToggleColumn}
                        fg={fg}
                        border={border}
                        main={main}
                    />
                </>
            )}

            {isDirty && (
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{
                        position: "fixed",
                        left: 0,
                        right: 0,
                        bottom: 0,
                        px: { xs: 2, md: 4 },
                        py: 1.6,
                        backgroundColor: bg.primary,
                        borderTop: `1px solid ${border.primary}`,
                        boxShadow: "0 -8px 24px -12px rgba(0,0,0,0.25)",
                        zIndex: 20,
                    }}
                >
                    <Typography sx={{ fontSize: 13, color: fg.secondary }}>
                        You have unsaved permission changes.
                    </Typography>
                    <Stack direction="row" gap={1.2}>
                        <Button onClick={handleReset} sx={{ textTransform: "none", color: fg.secondary }}>
                            Discard
                        </Button>
                        <Button
                            onClick={handleSave}
                            variant="contained"
                            disabled={saving}
                            sx={{
                                backgroundColor: main.primary,
                                textTransform: "none",
                                fontWeight: 700,
                                borderRadius: radiusTokens.md,
                                px: 2.6,
                            }}
                        >
                            {saving ? "Saving..." : "Save changes"}
                        </Button>
                    </Stack>
                </Stack>
            )}
        </Box>
    );
}