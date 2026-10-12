// @ts-nocheck
import { Stack, Typography, Box, InputBase } from "@mui/material";

export default function AddedSeoFields({ fg, fieldSx, form, set }) {
  return (
    <Stack gap={0.6}>
        <Typography
            sx={{
                fontSize: 12.5,
                fontWeight: 700,
                color: fg.primary,
            }}
        >
            Meta title
        </Typography>
    
        <Box sx={fieldSx}>
            <InputBase
                fullWidth
                value={form.meta_title}
                onChange={set("meta_title")}
                placeholder="SEO title"
                sx={{
                    fontSize: 14,
                    color: fg.primary,
                }}
            />
        </Box>
    </Stack>
  );
}
