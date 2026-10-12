// @ts-nocheck
import { Stack, Typography, Switch } from "@mui/material";

export default function AvailableRemotely({ fg, form, main, toggle }) {
  return (
    <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
    >
        <Typography
            sx={{
                fontSize: 13,
                fontWeight: 700,
                color: fg.primary,
            }}
        >
            Available remotely
        </Typography>
    
        <Switch
            checked={form.is_remote}
            onChange={toggle("is_remote")}
            sx={{
                "& .MuiSwitch-switchBase.Mui-checked": {
                    color: main.primary,
                },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":
                {
                    backgroundColor: main.primary,
                },
            }}
        />
    </Stack>
  );
}
