// @ts-nocheck
import { useColor } from "@/contexts/color";
import { Stack, Typography } from "@mui/material";

// Label/value row for key-fact lists inside a panel.
export function DetailRow({ label, value }) {
  const { fg, border } = useColor();
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      gap={1}
      sx={{ py: 1, borderBottom: `1px solid ${border.primary}` }}
    >
      <Typography sx={{ fontSize: 12.5, color: fg.tertiary, flexShrink: 0 }}>
        {label}
      </Typography>
      <Typography
        sx={{
          fontSize: 12.5,
          fontWeight: 600,
          color: fg.primary,
          textAlign: "right",
        }}
      >
        {value}
      </Typography>
    </Stack>
  );
}

export default DetailRow;
