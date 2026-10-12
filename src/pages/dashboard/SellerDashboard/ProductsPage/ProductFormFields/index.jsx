// @ts-nocheck
import { usePublicCategories } from "@/Hooks/categories";
import { usePublicSubcategories } from "@/Hooks/sub_categories";
import { usePublicCurrencies } from "@/Hooks/currencies";
import { useEffect } from "react";
import { Box } from "@mui/material";
import FormSection from "../FormSection";
import MultiImageUploadField from "../MultiImageUploadField";
import { fieldSx } from "./lib";

import { STATUS_OPTIONS } from "./data";
import RightColumn from "./RightColumn";
import LeftColumn from "./LeftColumn";

/**
 * `value` / `onChange(patch)` hold the full product form state as one
 * object so the Add and Edit pages can share this body without duplicating
 * ~20 individual useState calls.
 *
 * Note on types: everything typed into a number input still arrives as a
 * string via e.target.value — this component keeps that raw string in
 * state (so the input doesn't fight the user while typing "12." or ""),
 * and the actual number coercion happens once, at submit time, in the
 * products hooks. Don't skip that step if you change how this is wired up.
 * This applies to variant price/stock fields too.
 *
 * Layout: sections are arranged in two columns on wider screens (left/right)
 * and collapse to a single stacked column on small screens. Images is kept
 * full-width across both columns since the uploader needs the extra room.
 */
export default function ProductFormFields({ value, onChange, existingImageUrls, fg, border, main }) {
    const { fetchCategories, categories } = usePublicCategories();
    const { fetchSubcategories, subcategories } = usePublicSubcategories();
    const { fetchCurrencies, currencies } = usePublicCurrencies();

    // Fire once on mount. fetchX isn't in the dep array on purpose — these
    // hooks return a new function identity every render (same as the rest
    // of your Hooks/*.js files), so including them would refetch on every
    // keystroke elsewhere in the form.
    useEffect(() => {
        fetchCategories();
        fetchSubcategories({ limit: 100 });
        fetchCurrencies();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const set = (key) => (e) => onChange({ [key]: e.target?.value ?? e });
    const box = fieldSx(border);

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 1.6,
                alignItems: "start",
            }}
        >
            <Box sx={{ gridColumn: { xs: "1", md: "1 / -1" } }}>
                <FormSection title="Images" fg={fg} border={border}>
                    <MultiImageUploadField
                        existingImageUrls={existingImageUrls}
                        onChange={(files) => onChange({ imageFiles: files })}
                        border={border}
                        fg={fg}
                        main={main}
                    />
                </FormSection>
            </Box>

            {/* Left column */}
            <LeftColumn border={border} box={box} categories={categories} fg={fg} set={set} subcategories={subcategories} value={value} />

            {/* Right column */}
            <RightColumn border={border} box={box} currencies={currencies} fg={fg} main={main} onChange={onChange} set={set} value={value} />
        </Box>
    );
}

export { STATUS_OPTIONS } from "./data";
