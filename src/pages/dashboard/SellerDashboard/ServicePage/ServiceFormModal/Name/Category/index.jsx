// @ts-nocheck
import { Stack, Box, Typography, Select, MenuItem } from "@mui/material";

export default function Category({ categories, fg, fieldSx, form, set, subcategories }) {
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
                Category *
            </Typography>
    
            <Box sx={fieldSx}>
                <Select
                    fullWidth
                    variant="standard"
                    disableUnderline
                    displayEmpty
                    value={form.category_id}
                    onChange={set("category_id")}
                    sx={{
                        fontSize: 14,
                        color: fg.primary,
                    }}
                >
                    <MenuItem value="" disabled>
                        Select
                    </MenuItem>
    
                    {categories.map((c) => (
                        <MenuItem
                            key={c.id}
                            value={c.id}
                        >
                            {c.name}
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
                Subcategory
            </Typography>
    
            <Box sx={fieldSx}>
                <Select
                    fullWidth
                    variant="standard"
                    disableUnderline
                    displayEmpty
                    value={form.subcategory_id}
                    onChange={set("subcategory_id")}
                    sx={{
                        fontSize: 14,
                        color: fg.primary,
                    }}
                >
                    <MenuItem value="">
                        None
                    </MenuItem>
    
                    {subcategories
                        .filter(
                            (s) =>
                                !form.category_id ||
                                Number(s.category_id) ===
                                Number(form.category_id)
                        )
                        .map((s) => (
                            <MenuItem
                                key={s.id}
                                value={s.id}
                            >
                                {s.name}
                            </MenuItem>
                        ))}
                </Select>
            </Box>
        </Box>
    </Stack>
  );
}
