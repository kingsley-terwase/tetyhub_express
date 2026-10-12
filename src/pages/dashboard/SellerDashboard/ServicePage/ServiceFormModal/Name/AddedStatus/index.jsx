// @ts-nocheck
import { Stack, Typography, Box, Select, MenuItem } from "@mui/material";

export default function AddedStatus({ fg, fieldSx, form, set }) {
  return (
    <Stack gap={0.6}>
        <Typography
            sx={{
                fontSize: 12.5,
                fontWeight: 700,
                color: fg.primary,
            }}
        >
            Status
        </Typography>
    
        <Box sx={fieldSx}>
            <Select
                fullWidth
                variant="standard"
                disableUnderline
                value={form.status}
                onChange={set("status")}
                sx={{
                    fontSize: 14,
                    color: fg.primary,
                }}
            >
                <MenuItem value="active">
                    Active
                </MenuItem>
    
                <MenuItem value="paused">
                    Paused
                </MenuItem>
            </Select>
        </Box>
    </Stack>
  );
}
