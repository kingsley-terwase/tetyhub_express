// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { TYPES } from "../data";

/** Sliding segmented control for the fixed type enum — same pattern as the Scope picker on Admin Roles. */
function TypePicker({ value, onChange, border, fg, main, bg }) {
    const activeIndex = TYPES.findIndex((t) => t.id === value);

    return (
        <Box
            sx={{
                position: "relative",
                display: "flex",
                borderRadius: radiusTokens.md,
                border: `1px solid ${border.primary}`,
                backgroundColor: bg.primary,
                p: 0.4,
            }}
        >
            <Box
                sx={{
                    position: "absolute",
                    top: 4,
                    bottom: 4,
                    left: `calc(${(activeIndex * 100) / TYPES.length}% + 4px)`,
                    width: `calc(${100 / TYPES.length}% - 8px)`,
                    borderRadius: radiusTokens.sm ?? 6,
                    backgroundColor: main.primary,
                    transition: "left 0.25s ease",
                }}
            />
            {TYPES.map((t) => {
                const isActive = t.id === value;
                return (
                    <Box
                        key={t.id}
                        onClick={() => onChange(t.id)}
                        sx={{ position: "relative", zIndex: 1, flex: 1, textAlign: "center", py: 0.9, cursor: "pointer" }}
                    >
                        <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: isActive ? "#fff" : fg.secondary }}>
                            {t.label}
                        </Typography>
                    </Box>
                );
            })}
        </Box>
    );
}

export default TypePicker;
