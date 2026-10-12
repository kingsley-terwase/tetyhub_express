// @ts-nocheck
import { Stack, Box } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";

function SaveBar({ main }) {
  return (
    <Stack direction="row" justifyContent="flex-end" sx={{ mt: 2.4 }}>
      <Box
        sx={{
          backgroundColor: main.primary,
          color: "#fff",
          borderRadius: radiusTokens.sm ?? 8,
          px: 2.4,
          py: 1.1,
          fontSize: 13,
          fontWeight: 700,
          fontFamily: typefaces.primary,
          cursor: "pointer",
          textAlign: "center",
          width: { xs: "100%", sm: "auto" },
        }}
      >
        Save changes
      </Box>
    </Stack>
  );
}

export default SaveBar;
