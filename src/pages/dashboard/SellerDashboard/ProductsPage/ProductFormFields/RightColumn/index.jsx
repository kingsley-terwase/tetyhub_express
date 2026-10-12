// @ts-nocheck
import { Stack, Box, Select, MenuItem, InputBase } from "@mui/material";
import FormSection from "../../FormSection";
import Field from "../Field";
import VariantsSection from "../VariantsSection";
import ToggleRow from "../ToggleRow";
import { STATUS_OPTIONS } from "../data";

export default function RightColumn({ border, box, currencies, fg, main, onChange, set, value }) {
  return (
    <Stack gap={1.6}>
        <FormSection title="Pricing" fg={fg} border={border}>
            <Stack direction="row" gap={1.2}>
                <Box sx={{ flex: 1 }}>
                    <Field label="Currency" fg={fg}>
                        <Box sx={box}>
                            <Select
                                fullWidth
                                variant="standard"
                                disableUnderline
                                displayEmpty
                                value={value.currency_id || ""}
                                onChange={set("currency_id")}
                                sx={{ fontSize: 14, color: fg.primary }}
                            >
                                <MenuItem value="" disabled>Select</MenuItem>
                                {currencies.map((c) => (
                                    <MenuItem key={c.id} value={c.id}>{c.code}</MenuItem>
                                ))}
                            </Select>
                        </Box>
                    </Field>
                </Box>
                <Box sx={{ flex: 1 }}>
                    <Field label="Price" fg={fg}>
                        <Box sx={box}>
                            <InputBase fullWidth type="number" value={value.price} onChange={set("price")} placeholder="0.00" sx={{ fontSize: 14, color: fg.primary }} />
                        </Box>
                    </Field>
                </Box>
            </Stack>
    
            <Stack direction="row" gap={1.2}>
                <Box sx={{ flex: 1 }}>
                    <Field label="Compare-at price" fg={fg}>
                        <Box sx={box}>
                            <InputBase fullWidth type="number" value={value.compare_at_price} onChange={set("compare_at_price")} placeholder="Optional" sx={{ fontSize: 14, color: fg.primary }} />
                        </Box>
                    </Field>
                </Box>
                <Box sx={{ flex: 1 }}>
                    <Field label="Cost price" fg={fg}>
                        <Box sx={box}>
                            <InputBase fullWidth type="number" value={value.cost_price} onChange={set("cost_price")} placeholder="Optional" sx={{ fontSize: 14, color: fg.primary }} />
                        </Box>
                    </Field>
                </Box>
                <Box sx={{ flex: 1 }}>
                    <Field label="Discount %" fg={fg}>
                        <Box sx={box}>
                            <InputBase fullWidth type="number" value={value.discount} onChange={set("discount")} placeholder="0" sx={{ fontSize: 14, color: fg.primary }} />
                        </Box>
                    </Field>
                </Box>
            </Stack>
        </FormSection>
    
        <VariantsSection value={value} onChange={onChange} fg={fg} border={border} main={main} />
    
        <FormSection title="Inventory & shipping" fg={fg} border={border}>
            <ToggleRow label="Track inventory" checked={Boolean(value.track_inventory)} onChange={(v) => onChange({ track_inventory: v })} fg={fg} main={main} />
    
            {value.track_inventory && (
                <Stack direction="row" gap={1.2}>
                    <Box sx={{ flex: 1 }}>
                        <Field label="Stock" fg={fg}>
                            <Box sx={box}>
                                <InputBase fullWidth type="number" value={value.stock} onChange={set("stock")} placeholder="0" sx={{ fontSize: 14, color: fg.primary }} />
                            </Box>
                        </Field>
                    </Box>
                    <Box sx={{ flex: 1 }}>
                        <Field label="Low stock threshold" fg={fg}>
                            <Box sx={box}>
                                <InputBase fullWidth type="number" value={value.low_stock_threshold} onChange={set("low_stock_threshold")} placeholder="0" sx={{ fontSize: 14, color: fg.primary }} />
                            </Box>
                        </Field>
                    </Box>
                </Stack>
            )}
    
            <Stack direction="row" gap={1.2}>
                <Box sx={{ flex: 1 }}>
                    <Field label="Weight (kg)" fg={fg}>
                        <Box sx={box}>
                            <InputBase fullWidth type="number" value={value.weight} onChange={set("weight")} placeholder="Optional" sx={{ fontSize: 14, color: fg.primary }} />
                        </Box>
                    </Field>
                </Box>
                <Box sx={{ flex: 1 }}>
                    <Field label="L × W × H (cm)" fg={fg}>
                        <Stack direction="row" gap={0.8}>
                            <Box sx={{ ...box, flex: 1 }}>
                                <InputBase fullWidth type="number" value={value.length} onChange={set("length")} placeholder="L" sx={{ fontSize: 14, color: fg.primary }} />
                            </Box>
                            <Box sx={{ ...box, flex: 1 }}>
                                <InputBase fullWidth type="number" value={value.width} onChange={set("width")} placeholder="W" sx={{ fontSize: 14, color: fg.primary }} />
                            </Box>
                            <Box sx={{ ...box, flex: 1 }}>
                                <InputBase fullWidth type="number" value={value.height} onChange={set("height")} placeholder="H" sx={{ fontSize: 14, color: fg.primary }} />
                            </Box>
                        </Stack>
                    </Field>
                </Box>
            </Stack>
    
            <ToggleRow label="Free shipping" checked={Boolean(value.free_shipping)} onChange={(v) => onChange({ free_shipping: v })} fg={fg} main={main} />
        </FormSection>
    
        <FormSection title="Visibility" fg={fg} border={border}>
            <Field label="Status" fg={fg}>
                <Box sx={box}>
                    <Select
                        fullWidth
                        variant="standard"
                        disableUnderline
                        value={value.status}
                        onChange={set("status")}
                        sx={{ fontSize: 14, color: fg.primary }}
                    >
                        {STATUS_OPTIONS.map((s) => (
                            <MenuItem key={s.id} value={s.id}>{s.label}</MenuItem>
                        ))}
                    </Select>
                </Box>
            </Field>
    
            <ToggleRow label="Featured" checked={Boolean(value.is_featured)} onChange={(v) => onChange({ is_featured: v })} fg={fg} main={main} />
            <ToggleRow label="Digital product" checked={Boolean(value.is_digital)} onChange={(v) => onChange({ is_digital: v })} fg={fg} main={main} />
        </FormSection>
    </Stack>
  );
}
