// @ts-nocheck
import { Stack, Typography } from "@mui/material";

function MiniStat({ label, value, fg }) {
  return (
    <Stack sx={{ minWidth: 78 }}>
      <Typography sx={{ fontSize: 10.5, color: fg.tertiary }}>
        {label}
      </Typography>
      <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>
        {value}
      </Typography>
    </Stack>
  );
}

export default MiniStat;
