// @ts-nocheck
import { Stack, Typography, Box, InputBase } from "@mui/material";

export default function NameX({ fg, fieldSx, form, set }) {
  return (
    <Stack gap={0.6}>
        <Typography
            sx={{
                fontSize: 12.5,
                fontWeight: 700,
                color: fg.primary,
            }}
        >
            Name *
        </Typography>
    
        <Box sx={fieldSx}>
            <InputBase
                fullWidth
                value={form.name}
                onChange={set("name")}
                placeholder="e.g. Home Cleaning"
                sx={{
                    fontSize: 15,
                    color: fg.primary,
                }}
            />
        </Box>
    </Stack>
  );
}
