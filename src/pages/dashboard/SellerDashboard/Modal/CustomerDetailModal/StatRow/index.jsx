// @ts-nocheck
import { Stack, Typography } from "@mui/material";

function StatRow({ label, value, fg }) {
  return (
    <Stack direction="row" justifyContent="space-between" sx={{ py: 0.5 }}>
      <Typography sx={{ fontSize: 12.5, color: fg.tertiary }}>
        {label}
      </Typography>
      <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>
        {value}
      </Typography>
    </Stack>
  );
}

export default StatRow;
