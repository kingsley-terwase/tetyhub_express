// @ts-nocheck
import { Stack, Box, InputBase, Typography } from "@mui/material";
import { palette } from "@/lib/theme";
import { fieldSx } from "../lib";
import Field from "../Field";

/**
 * Single row inside the Variants section. Holds name/SKU/price/stock for
 * one variant (e.g. "Black / Large"). Kept as raw strings in state, same
 * rationale as the rest of the form — coercion to numbers happens at
 * submit time in the products hooks, not here.
 */
function VariantRow({ variant, index, onUpdate, onRemove, fg, border }) {
    const box = fieldSx(border);
    const set = (key) => (e) =>
        onUpdate(index, { ...variant, [key]: e.target?.value ?? e });

    return (
        <Stack
            direction="row"
            gap={1}
            alignItems="flex-end"
            sx={{ border: `1px solid ${border.primary}`, borderRadius: 2, p: 1.2 }}
        >
            <Box sx={{ flex: 1.2 }}>
                <Field label="Variant name" fg={fg}>
                    <Box sx={box}>
                        <InputBase
                            fullWidth
                            value={variant.name || ""}
                            onChange={set("name")}
                            placeholder="e.g. Black / Large"
                            sx={{ fontSize: 13, color: fg.primary }}
                        />
                    </Box>
                </Field>
            </Box>

            <Box sx={{ flex: 1 }}>
                <Field label="SKU" fg={fg}>
                    <Box sx={box}>
                        <InputBase
                            fullWidth
                            value={variant.sku || ""}
                            onChange={set("sku")}
                            placeholder="Optional"
                            sx={{ fontSize: 13, color: fg.primary }}
                        />
                    </Box>
                </Field>
            </Box>

            <Box sx={{ flex: 0.8 }}>
                <Field label="Price" fg={fg}>
                    <Box sx={box}>
                        <InputBase
                            fullWidth
                            type="number"
                            value={variant.price ?? ""}
                            onChange={set("price")}
                            placeholder="0.00"
                            sx={{ fontSize: 13, color: fg.primary }}
                        />
                    </Box>
                </Field>
            </Box>

            <Box sx={{ flex: 0.8 }}>
                <Field label="Stock" fg={fg}>
                    <Box sx={box}>
                        <InputBase
                            fullWidth
                            type="number"
                            value={variant.stock ?? ""}
                            onChange={set("stock")}
                            placeholder="0"
                            sx={{ fontSize: 13, color: fg.primary }}
                        />
                    </Box>
                </Field>
            </Box>

            <Box sx={{ pb: 1 }}>
                <Typography
                    onClick={() => onRemove(index)}
                    sx={{ fontSize: 12, fontWeight: 700, color: palette.danger, cursor: "pointer", whiteSpace: "nowrap" }}
                >
                    Remove
                </Typography>
            </Box>
        </Stack>
    );
}

export default VariantRow;
