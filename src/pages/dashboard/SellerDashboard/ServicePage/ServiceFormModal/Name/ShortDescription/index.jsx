// @ts-nocheck
import { Stack, Typography, Box, InputBase } from "@mui/material";

export default function ShortDescription({ fg, fieldSx, form, set }) {
  return (
    <Stack gap={0.6}>
        <Typography
            sx={{
                fontSize: 12.5,
                fontWeight: 700,
                color: fg.primary,
            }}
        >
            Short description
        </Typography>
    
        <Box sx={fieldSx}>
            <InputBase
                fullWidth
                value={form.short_description}
                onChange={set("short_description")}
                placeholder="One-line summary"
                sx={{
                    fontSize: 14,
                    color: fg.primary,
                }}
            />
        </Box>
    </Stack>
  );
}
