// @ts-nocheck
import { Stack, Typography } from "@mui/material";

function Row({ label, value, fg, accent }) {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between">
      <Typography sx={{ fontSize: 13, color: fg.secondary }}>{label}</Typography>
      <Typography sx={{ fontSize: 13, fontWeight: 700, color: accent ?? fg.primary }}>
        {value}
      </Typography>
    </Stack>
  );
}

export default Row;
