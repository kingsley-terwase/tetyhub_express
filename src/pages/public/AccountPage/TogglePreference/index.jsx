// @ts-nocheck
import { Stack, Typography, Switch } from "@mui/material";

function TogglePreference({
  label,
  description,
  checked,
  onChange,
  border,
  fg,
  main,
  disabled,
}) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      gap={2}
      sx={{ py: 1.4, borderBottom: `1px solid ${border.primary}` }}
    >
      <Stack sx={{ minWidth: 0 }}>
        <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: fg.primary }}>
          {label}
        </Typography>
        <Typography sx={{ fontSize: 12, color: fg.tertiary, mt: 0.2 }}>
          {description}
        </Typography>
      </Stack>
      <Switch
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        sx={{
          "& .MuiSwitch-switchBase.Mui-checked": { color: main.primary },
          "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
            backgroundColor: main.primary,
          },
        }}
      />
    </Stack>
  );
}

export default TogglePreference;
