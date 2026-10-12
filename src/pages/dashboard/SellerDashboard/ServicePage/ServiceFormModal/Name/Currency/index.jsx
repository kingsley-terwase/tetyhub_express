// @ts-nocheck
import { Stack, Box, Typography, Select, MenuItem, InputBase } from "@mui/material";
import { formatNaira, splitBooking, rules } from "@/config/platform";

export default function Currency({ currencies, fg, fieldSx, form, set }) {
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
                Currency *
            </Typography>
    
            <Box sx={fieldSx}>
                <Select
                    fullWidth
                    variant="standard"
                    disableUnderline
                    displayEmpty
                    value={form.currency_id}
                    onChange={set("currency_id")}
                    sx={{
                        fontSize: 14,
                        color: fg.primary,
                    }}
                >
                    <MenuItem value="" disabled>
                        Select
                    </MenuItem>
    
                    {currencies.map((c) => (
                        <MenuItem
                            key={c.id}
                            value={c.id}
                        >
                            {c.code}
                        </MenuItem>
                    ))}
                </Select>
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
                Base price *
            </Typography>
    
            <Box sx={fieldSx}>
                <InputBase
                    fullWidth
                    type="number"
                    value={form.base_price}
                    onChange={set("base_price")}
                    placeholder="0.00"
                    inputProps={{ min: 0 }}
                    sx={{
                        fontSize: 14,
                        color: fg.primary,
                    }}
                />
            </Box>
            {Number(form.base_price) > 0 && (
                <Typography sx={{ mt: 0.6, fontSize: 11.5, color: fg.tertiary, lineHeight: 1.5 }}>
                    You earn {formatNaira(splitBooking(Number(form.base_price)).providerPayout)} after the {rules.serviceCommission.default}% commission.
                    Max {formatNaira(rules.maxBookingValue)} per booking.
                </Typography>
            )}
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
                Compare-at
            </Typography>
    
            <Box sx={fieldSx}>
                <InputBase
                    fullWidth
                    type="number"
                    value={form.compare_at_price}
                    onChange={set("compare_at_price")}
                    placeholder="Optional"
                    inputProps={{ min: 0 }}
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
