import { Stack, Typography } from "@mui/material";

export default function Products({ error, fg, main }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      mb={1.5}
    >
      <Typography variant="body2" fontWeight={700} sx={{ color: fg.primary }}>
        Products
      </Typography>
      {error && (
        <Typography variant="caption" sx={{ color: main.error }}>
          {error}
        </Typography>
      )}
    </Stack>
  );
}
