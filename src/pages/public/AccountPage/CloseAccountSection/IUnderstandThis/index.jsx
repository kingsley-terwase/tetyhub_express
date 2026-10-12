// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { palette } from "@/lib/theme";

export default function IUnderstandThis({ border, confirmed, fg, setConfirmed }) {
  return (
    <Stack
      direction="row"
      alignItems="flex-start"
      gap={1}
      onClick={() => setConfirmed(!confirmed)}
      sx={{ cursor: "pointer", mb: 2 }}
    >
      <Box
        sx={{
          width: 17,
          height: 17,
          borderRadius: 4,
          border: `1.5px solid ${confirmed ? palette.danger : border.primary}`,
          backgroundColor: confirmed ? palette.danger : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          mt: "1px",
        }}
      >
        {confirmed && (
          <Typography sx={{ fontSize: 11, color: "#fff", lineHeight: 1 }}>
            ✓
          </Typography>
        )}
      </Box>
      <Typography
        sx={{ fontSize: 12.5, color: fg.secondary, lineHeight: 1.5 }}
      >
        I understand this action is permanent and I want to close my TetyHub
        account.
      </Typography>
    </Stack>
  );
}
