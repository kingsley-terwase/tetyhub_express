// @ts-nocheck
import { Stack, Typography, Box, InputBase } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

function ModalField({
  label,
  hint,
  value,
  onChange,
  placeholder,
  fg,
  border,
  multiline,
  minRows,
}) {
  return (
    <Stack gap={0.6} sx={{ mb: 1.6 }}>
      <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}>
        {label}
      </Typography>
      {hint && (
        <Typography sx={{ fontSize: 11.5, color: fg.tertiary, mt: -0.4 }}>
          {hint}
        </Typography>
      )}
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
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          multiline={multiline}
          minRows={minRows}
          sx={{
            fontSize: 15,
            width: "100%",
            color: fg.primary,
            "& textarea, & input": { fontSize: 15 },
          }}
        />
      </Box>
    </Stack>
  );
}

export default ModalField;
