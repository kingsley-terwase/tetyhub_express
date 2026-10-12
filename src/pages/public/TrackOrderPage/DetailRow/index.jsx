// @ts-nocheck
import { Stack, Typography } from "@mui/material";

function DetailRow({ icon: Icon, label, value, fg }) {
  return (
    <Stack direction="row" alignItems="flex-start" gap={1.1}>
      <Icon
        style={{
          fontSize: 16,
          color: fg.tertiary,
          marginTop: 1,
          flexShrink: 0,
        }}
      />
      <Stack>
        <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
          {label}
        </Typography>
        <Typography sx={{ fontSize: 13, fontWeight: 600, color: fg.primary }}>
          {value}
        </Typography>
      </Stack>
    </Stack>
  );
}

export default DetailRow;
