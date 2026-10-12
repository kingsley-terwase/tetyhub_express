// @ts-nocheck
import { Stack, Typography, Box, InputBase } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

function FormField({ label, value, onChange, type = "text", border, fg }) {
  return (
    <Stack sx={{ flex: 1, minWidth: 0 }} gap={0.5}>
      <Typography sx={{ fontSize: 12, fontWeight: 600, color: fg.secondary }}>
        {label}
      </Typography>
      <Box
        sx={{
          border: `1px solid ${border.primary}`,
          borderRadius: radiusTokens.sm ?? 8,
          px: 1.4,
          py: 1,
        }}
      >
        <InputBase
          value={value}
          onChange={(e) => onChange(e.target.value)}
          type={type}
          sx={{ fontSize: 13, width: "100%", color: fg.primary }}
        />
      </Box>
    </Stack>
  );
}

export default FormField;
