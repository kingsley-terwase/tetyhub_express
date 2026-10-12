// @ts-nocheck
import { Stack, Box, Typography, InputBase } from "@mui/material";

export default function CancellationWindowHrs({ fg, fieldSx, form, set }) {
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
                Cancellation window (hrs)
            </Typography>
    
            <Box sx={fieldSx}>
                <InputBase
                    fullWidth
                    type="number"
                    value={
                        form.cancellation_window_hours
                    }
                    onChange={set(
                        "cancellation_window_hours"
                    )}
                    placeholder="Optional"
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
                Cancellation fee %
            </Typography>
    
            <Box sx={fieldSx}>
                <InputBase
                    fullWidth
                    type="number"
                    value={
                        form.cancellation_fee_percent
                    }
                    onChange={set(
                        "cancellation_fee_percent"
                    )}
                    placeholder="Optional"
                    inputProps={{
                        min: 0,
                        max: 100,
                    }}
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
