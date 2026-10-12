// @ts-nocheck
import { Stack, Box, InputBase, Select, MenuItem } from "@mui/material";
import FormSection from "../../FormSection";
import Field from "../Field";

export default function LeftColumn({ border, box, categories, fg, set, subcategories, value }) {
  return (
    <Stack gap={1.6}>
        <FormSection title="Basic info" fg={fg} border={border}>
            <Field label="Name" fg={fg}>
                <Box sx={box}>
                    <InputBase fullWidth value={value.name} onChange={set("name")} placeholder="e.g. Wireless Mouse" sx={{ fontSize: 15, color: fg.primary }} />
                </Box>
            </Field>
    
            <Field label="Short description" fg={fg}>
                <Box sx={box}>
                    <InputBase fullWidth value={value.short_description} onChange={set("short_description")} placeholder="One-line summary shown in listings" sx={{ fontSize: 14, color: fg.primary }} />
                </Box>
            </Field>
    
            <Field label="Description" fg={fg}>
                <Box sx={box}>
                    <InputBase fullWidth multiline minRows={3} value={value.description} onChange={set("description")} placeholder="Full product details" sx={{ fontSize: 14, color: fg.primary }} />
                </Box>
            </Field>
        </FormSection>
    
        <FormSection title="Organization" description="Where this product lives in your catalog" fg={fg} border={border}>
            <Stack direction="row" gap={1.2}>
                <Box sx={{ flex: 1 }}>
                    <Field label="SKU" fg={fg}>
                        <Box sx={box}>
                            <InputBase fullWidth value={value.sku} onChange={set("sku")} placeholder="e.g. WM-001" sx={{ fontSize: 14, color: fg.primary }} />
                        </Box>
                    </Field>
                </Box>
                <Box sx={{ flex: 1 }}>
                    <Field label="Barcode" fg={fg}>
                        <Box sx={box}>
                            <InputBase fullWidth value={value.barcode} onChange={set("barcode")} placeholder="Optional" sx={{ fontSize: 14, color: fg.primary }} />
                        </Box>
                    </Field>
                </Box>
            </Stack>
    
            <Field label="Category" fg={fg}>
                <Box sx={box}>
                    <Select
                        fullWidth
                        variant="standard"
                        disableUnderline
                        displayEmpty
                        value={value.category_id || ""}
                        onChange={set("category_id")}
                        sx={{ fontSize: 14, color: fg.primary }}
                    >
                        <MenuItem value="" disabled>Select a category</MenuItem>
                        {categories.map((c) => (
                            <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>
                        ))}
                    </Select>
                </Box>
            </Field>
    
            <Field label="Subcategory" fg={fg}>
                <Box sx={box}>
                    <Select
                        fullWidth
                        variant="standard"
                        disableUnderline
                        displayEmpty
                        value={value.subcategory_id || ""}
                        onChange={set("subcategory_id")}
                        sx={{ fontSize: 14, color: fg.primary }}
                    >
                        <MenuItem value="">None</MenuItem>
                        {subcategories
                            .filter((s) => !value.category_id || s.category_id === value.category_id)
                            .map((s) => (
                                <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
                            ))}
                    </Select>
                </Box>
            </Field>
    
            <Field label="Brand" fg={fg}>
                <Box sx={box}>
                    <InputBase fullWidth value={value.brand} onChange={set("brand")} placeholder="Optional" sx={{ fontSize: 14, color: fg.primary }} />
                </Box>
            </Field>
        </FormSection>
    
        <FormSection title="Tags & SEO" defaultOpen={false} fg={fg} border={border}>
            <Field label="Tags" fg={fg}>
                <Box sx={box}>
                    <InputBase
                        fullWidth
                        value={value.tagsInput}
                        onChange={set("tagsInput")}
                        placeholder="Comma-separated, e.g. wireless, ergonomic"
                        sx={{ fontSize: 14, color: fg.primary }}
                    />
                </Box>
            </Field>
    
            <Field label="Meta title" fg={fg}>
                <Box sx={box}>
                    <InputBase fullWidth value={value.meta_title} onChange={set("meta_title")} placeholder="Optional, for SEO" sx={{ fontSize: 14, color: fg.primary }} />
                </Box>
            </Field>
    
            <Field label="Meta description" fg={fg}>
                <Box sx={box}>
                    <InputBase fullWidth multiline minRows={2} value={value.meta_description} onChange={set("meta_description")} placeholder="Optional, for SEO" sx={{ fontSize: 14, color: fg.primary }} />
                </Box>
            </Field>
        </FormSection>
    </Stack>
  );
}
