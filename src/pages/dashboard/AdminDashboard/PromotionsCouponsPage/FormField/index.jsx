// @ts-nocheck
import { Stack, Typography, Box, InputBase } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

function FormField({ label, placeholder, border, fg }) {
  return (
    <Stack sx={{ flex: 1 }} gap={0.6}>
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
          placeholder={placeholder}
          sx={{
            fontSize: 16,
            width: "100%",
            color: fg.primary,
            "& input": { fontSize: 16 },
          }}
        />
      </Box>
    </Stack>
  );
}

export default FormField;
