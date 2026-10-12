// @ts-nocheck
import { Stack, Box, Typography, InputBase } from "@mui/material";

export default function DurationMins({ fg, fieldSx, form, set }) {
  return (
    <Stack direction="row" gap={1.2}>
        <Box sx={{ flex: 1 }}>
            <Typography
                sx={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: fg.primary,
                    mb: 0.6,
                }}
            >
                Duration (mins) *
            </Typography>
    
            <Box sx={fieldSx}>
                <InputBase
                    fullWidth
                    type="number"
                    value={form.duration_mins}
                    onChange={set("duration_mins")}
                    placeholder="60"
                    inputProps={{ min: 1 }}
                    sx={{
                        fontSize: 14,
                        color: fg.primary,
                    }}
                />
            </Box>
        </Box>
    
        <Box sx={{ flex: 1 }}>
            <Typography
                sx={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: fg.primary,
                    mb: 0.6,
                }}
            >
                Buffer (mins)
            </Typography>
    
            <Box sx={fieldSx}>
                <InputBase
                    fullWidth
                    type="number"
                    value={form.buffer_mins}
                    onChange={set("buffer_mins")}
                    placeholder="0"
                    inputProps={{ min: 0 }}
                    sx={{
                        fontSize: 14,
                        color: fg.primary,
                    }}
                />
            </Box>
        </Box>
    
        <Box sx={{ flex: 1 }}>
            <Typography
                sx={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: fg.primary,
                    mb: 0.6,
                }}
            >
                Max bookings/slot *
            </Typography>
    
            <Box sx={fieldSx}>
                <InputBase
                    fullWidth
                    type="number"
                    value={form.max_bookings_per_slot}
                    onChange={set(
                        "max_bookings_per_slot"
                    )}
                    placeholder="1"
                    inputProps={{ min: 1 }}
                    sx={{
                        fontSize: 14,
                        color: fg.primary,
                    }}
                />
            </Box>
        </Box>
    </Stack>
  );
}
