// @ts-nocheck
import { Stack, Typography } from "@mui/material";

function Field({ label, fg, children }) {
    return (
        <Stack gap={0.6}>
            <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>{label}</Typography>
            {children}
        </Stack>
    );
}

export default Field;
