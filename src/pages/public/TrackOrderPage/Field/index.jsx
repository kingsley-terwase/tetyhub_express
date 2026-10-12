// @ts-nocheck
import { Stack, Typography, Box, InputBase } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

function Field({ label, value, onChange, border, fg }) {
  return (
    <Stack sx={{ flex: 1, minWidth: 0 }} gap={0.5}>
      <Typography sx={{ fontSize: 11.5, fontWeight: 600, color: fg.secondary }}>
        {label}
      </Typography>
      <Box
        sx={{
          border: `1px solid ${border.primary}`,
          borderRadius: radiusTokens.sm ?? 8,
          px: 1.3,
          py: 0.9,
          backgroundColor: "#fff",
        }}
      >
        <InputBase
          value={value}
          onChange={(e) => onChange(e.target.value)}
          sx={{ fontSize: 12.5, width: "100%", color: fg.primary }}
        />
      </Box>
    </Stack>
  );
}

export default Field;
