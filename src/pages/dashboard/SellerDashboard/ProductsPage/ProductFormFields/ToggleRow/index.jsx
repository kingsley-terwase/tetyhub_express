// @ts-nocheck
import { Stack, Typography, Switch } from "@mui/material";

function ToggleRow({ label, checked, onChange, fg, main }) {
    return (
        <Stack direction="row" alignItems="center" justifyContent="center">
            <Typography sx={{ fontSize: 13, fontWeight: 700, color: fg.primary }}>{label}</Typography>
            <Switch
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                sx={{
                    "& .MuiSwitch-switchBase.Mui-checked": { color: main.primary },
                    "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: main.primary },
                }}
            />
        </Stack>
    );
}

export default ToggleRow;
