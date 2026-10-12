// @ts-nocheck
import { Stack, Typography, Box, Select, MenuItem } from "@mui/material";
import { LOCATION_TYPES } from "../../data";

export default function Location({ fg, fieldSx, form, set }) {
  return (
    <Stack gap={0.6}>
        <Typography
            sx={{
                fontSize: 12.5,
                fontWeight: 700,
                color: fg.primary,
            }}
        >
            Location
        </Typography>
    
        <Box sx={fieldSx}>
            <Select
                fullWidth
                variant="standard"
                disableUnderline
                value={form.location_type}
                onChange={set("location_type")}
                sx={{
                    fontSize: 14,
                    color: fg.primary,
                }}
            >
                {LOCATION_TYPES.map((l) => (
                    <MenuItem
                        key={l.id}
                        value={l.id}
                    >
                        {l.label}
                    </MenuItem>
                ))}
            </Select>
        </Box>
    </Stack>
  );
}
