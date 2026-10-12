// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { radiusTokens } from "@/lib/theme";
import { SCOPES } from "../data";

/** Sliding segmented control for the fixed scope enum. `disabled` locks it
 * for system roles, where the backend rejects any change with a 409. */
function ScopePicker({ value, onChange, disabled, border, fg, main, bg }) {
    const activeIndex = SCOPES.findIndex((s) => s.id === value);

    return (
        <Box
            sx={{
                position: "relative",
                display: "flex",
                borderRadius: radiusTokens.md,
                border: `1px solid ${border.primary}`,
                backgroundColor: bg.primary,
                p: 0.4,
                opacity: disabled ? 0.55 : 1,
            }}
        >
            <Box
                sx={{
                    position: "absolute",
                    top: 4,
                    bottom: 4,
                    left: `calc(${(activeIndex * 100) / SCOPES.length}% + 4px)`,
                    width: `calc(${100 / SCOPES.length}% - 8px)`,
                    borderRadius: radiusTokens.sm ?? 6,
                    backgroundColor: main.primary,
                    transition: "left 0.25s ease",
                }}
            />
            {SCOPES.map((s) => {
                const isActive = s.id === value;
                return (
                    <Box
                        key={s.id}
                        onClick={() => !disabled && onChange(s.id)}
                        sx={{
                            position: "relative",
                            zIndex: 1,
                            flex: 1,
                            textAlign: "center",
                            py: 0.9,
                            cursor: disabled ? "not-allowed" : "pointer",
                        }}
                    >
                        <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: isActive ? "#fff" : fg.secondary }}>
                            {s.label}
                        </Typography>
                    </Box>
                );
            })}
        </Box>
    );
}

export default ScopePicker;
