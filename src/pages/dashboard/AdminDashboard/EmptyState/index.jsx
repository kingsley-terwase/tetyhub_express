// @ts-nocheck
import { useColor } from "@/contexts/color";
import { Stack, Box, Typography } from "@mui/material";

// Empty state for zero-result lists/tables.
export function EmptyState({ icon: Icon, title, subtitle }) {
  const { fg, border } = useColor();
  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      gap={1}
      sx={{ py: 6, px: 2, textAlign: "center" }}
    >
      {Icon && (
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: `1.5px solid ${border.primary}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: fg.tertiary,
            mb: 0.5,
          }}
        >
          <Icon style={{ fontSize: 20 }} />
        </Box>
      )}
      <Typography sx={{ fontSize: 14, fontWeight: 700, color: fg.primary }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography sx={{ fontSize: 12.5, color: fg.tertiary, maxWidth: 320 }}>
          {subtitle}
        </Typography>
      )}
    </Stack>
  );
}

export default EmptyState;
