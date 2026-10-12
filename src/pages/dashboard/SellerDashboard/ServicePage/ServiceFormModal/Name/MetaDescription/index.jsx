// @ts-nocheck
import { Stack, Typography, Box, InputBase } from "@mui/material";

export default function MetaDescription({ fg, fieldSx, form, set }) {
  return (
    <Stack gap={0.6}>
        <Typography
            sx={{
                fontSize: 12.5,
                fontWeight: 700,
                color: fg.primary,
            }}
        >
            Meta description
        </Typography>
    
        <Box sx={fieldSx}>
            <InputBase
                fullWidth
                multiline
                minRows={2}
                value={form.meta_description}
                onChange={set("meta_description")}
                placeholder="SEO description"
                sx={{
                    fontSize: 14,
                    color: fg.primary,
                }}
            />
        </Box>
    </Stack>
  );
}
