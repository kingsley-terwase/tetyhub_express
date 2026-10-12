// @ts-nocheck
import { Stack, Typography, Box, InputBase } from "@mui/material";

export default function Tags({ fg, fieldSx, form, set }) {
  return (
    <Stack gap={0.6}>
        <Typography
            sx={{
                fontSize: 12.5,
                fontWeight: 700,
                color: fg.primary,
            }}
        >
            Tags
        </Typography>
    
        <Box sx={fieldSx}>
            <InputBase
                fullWidth
                value={form.tagsInput}
                onChange={set("tagsInput")}
                placeholder="Comma-separated"
                sx={{
                    fontSize: 14,
                    color: fg.primary,
                }}
            />
        </Box>
    </Stack>
  );
}
