// @ts-nocheck
import { Stack, Typography, Box, InputBase } from "@mui/material";

export default function Description({ fg, fieldSx, form, set }) {
  return (
    <Stack gap={0.6}>
        <Typography
            sx={{
                fontSize: 12.5,
                fontWeight: 700,
                color: fg.primary,
            }}
        >
            Description
        </Typography>
    
        <Box sx={fieldSx}>
            <InputBase
                fullWidth
                multiline
                minRows={3}
                value={form.description}
                onChange={set("description")}
                placeholder="Full details"
                sx={{
                    fontSize: 14,
                    color: fg.primary,
                }}
            />
        </Box>
    </Stack>
  );
}
