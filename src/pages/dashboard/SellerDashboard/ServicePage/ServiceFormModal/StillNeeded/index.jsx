// @ts-nocheck
import { DialogActions, Typography, Stack, Button } from "@mui/material";
import { palette, radiusTokens } from "@/lib/theme";

export default function StillNeeded({ fg, isEditing, isValid, loading, main, onClose, validationErrors }) {
  return (
    <DialogActions
        sx={{
            px: 3,
            pb: 2.5,
            flexDirection: "column",
            alignItems: "stretch",
            gap: 1,
        }}
    >
        {/* This is the fix for "button never becomes clickable":
            instead of a silent disabled flag, tell the user
            exactly what's still missing. */}
        {!isValid && (
            <Typography
                sx={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: palette.danger,
                    textAlign: "right",
                }}
            >
                Still needed: {validationErrors.join(", ")}
            </Typography>
        )}
    
        <Stack direction="row" justifyContent="flex-end" gap={1}>
            <Button
                onClick={onClose}
                sx={{
                    textTransform: "none",
                    color: fg.secondary,
                }}
            >
                Cancel
            </Button>
    
            <Button
                type="submit"
                variant="contained"
                disabled={loading || !isValid}
                sx={{
                    backgroundColor: main.primary,
                    textTransform: "none",
                    fontWeight: 700,
                    borderRadius: radiusTokens.md,
                    px: 2.4,
                }}
            >
                {loading
                    ? "Saving..."
                    : isEditing
                        ? "Save changes"
                        : "Create service"}
            </Button>
        </Stack>
    </DialogActions>
  );
}
