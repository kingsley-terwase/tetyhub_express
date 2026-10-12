// @ts-nocheck
import FormSection from "../../FormSection";
import { Stack, Box, Typography } from "@mui/material";
import ToggleRow from "../ToggleRow";
import VariantRow from "../VariantRow";

/**
 * Toggle + dynamic list of variant rows. Only relevant when
 * value.has_variants is true; otherwise just shows the toggle.
 * value.variants is an array of { name, sku, price, stock } objects,
 * created/managed entirely through onChange({ variants: [...] }).
 */
function VariantsSection({ value, onChange, fg, border, main }) {
    const variants = value.variants || [];

    const addVariant = () => {
        onChange({
            variants: [...variants, { name: "", sku: "", price: "", stock: "" }],
        });
    };

    const updateVariant = (index, updated) => {
        const next = [...variants];
        next[index] = updated;
        onChange({ variants: next });
    };

    const removeVariant = (index) => {
        onChange({ variants: variants.filter((_, i) => i !== index) });
    };

    return (
        <FormSection
            title="Variants"
            description="Enable if this product comes in multiple options like size or color"
            fg={fg}
            border={border}
        >
            <ToggleRow
                label="This product has variants"
                checked={Boolean(value.has_variants)}
                onChange={(v) => {
                    onChange({
                        has_variants: v,
                        // Seed one empty row the first time it's turned on
                        variants:
                            v && variants.length === 0
                                ? [{ name: "", sku: "", price: "", stock: "" }]
                                : variants,
                    });
                }}
                fg={fg}
                main={main}
            />

            {value.has_variants && (
                <Stack gap={1.2} sx={{ mt: 1 }}>
                    {variants.map((variant, index) => (
                        <VariantRow
                            key={index}
                            variant={variant}
                            index={index}
                            onUpdate={updateVariant}
                            onRemove={removeVariant}
                            fg={fg}
                            border={border}
                        />
                    ))}

                    <Box
                        onClick={addVariant}
                        sx={{
                            border: `1px dashed ${border.primary}`,
                            borderRadius: 2,
                            py: 1,
                            textAlign: "center",
                            cursor: "pointer",
                        }}
                    >
                        <Typography sx={{ fontSize: 13, fontWeight: 700, color: main.primary }}>
                            + Add another variant
                        </Typography>
                    </Box>
                </Stack>
            )}
        </FormSection>
    );
}

export default VariantsSection;
