// @ts-nocheck
import { Stack, Typography, Box, Button } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

export default function AddedThumbnail({ border, fg, fieldSx, form, handleThumbnailChange }) {
  return (
    <Stack gap={0.6}>
        <Typography
            sx={{
                fontSize: 12.5,
                fontWeight: 700,
                color: fg.primary,
            }}
        >
            Thumbnail *
        </Typography>
    
        <Box sx={fieldSx}>
            <Button
                component="label"
                variant="outlined"
                sx={{
                    textTransform: "none",
                    borderColor: border.primary,
                    color: fg.primary,
                }}
            >
                {form.thumbnail
                    ? "Change thumbnail"
                    : "Choose thumbnail"}
    
                <input
                    hidden
                    type="file"
                    accept="image/*"
                    onChange={handleThumbnailChange}
                />
            </Button>
    
            {form.thumbnail && (
                <Box
                    component="img"
                    src={form.thumbnail}
                    alt="Thumbnail preview"
                    sx={{
                        display: "block",
                        width: 80,
                        height: 80,
                        objectFit: "cover",
                        borderRadius:
                            radiusTokens.sm ?? 8,
                        mt: 1,
                    }}
                />
            )}
        </Box>
    </Stack>
  );
}
