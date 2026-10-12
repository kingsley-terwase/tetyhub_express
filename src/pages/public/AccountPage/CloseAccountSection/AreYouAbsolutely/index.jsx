// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { spacingTokens, radiusTokens, typefaces, palette } from "@/lib/theme";

export default function AreYouAbsolutely({ border, fg, setShowModal, showModal }) {
  return (
    showModal && (
      <Box
        onClick={() => setShowModal(false)}
        sx={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.45)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 50,
          px: spacingTokens.md,
        }}
      >
        <Box
          onClick={(e) => e.stopPropagation()}
          sx={{
            backgroundColor: "#fff",
            borderRadius: radiusTokens.md,
            p: spacingTokens.lg,
            maxWidth: 380,
            width: "100%",
          }}
        >
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 16,
              fontWeight: 800,
              color: fg.primary,
              mb: 1,
            }}
          >
            Are you absolutely sure?
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: fg.secondary,
              lineHeight: 1.6,
              mb: 2.5,
            }}
          >
            This will immediately and permanently close your account. This
            cannot be reversed.
          </Typography>
          <Stack direction="row" gap={1}>
            <Box
              sx={{
                flex: 1,
                textAlign: "center",
                backgroundColor: palette.danger,
                color: "#fff",
                borderRadius: radiusTokens.sm ?? 8,
                py: 1.1,
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Yes, close it
            </Box>
            <Box
              onClick={() => setShowModal(false)}
              sx={{
                flex: 1,
                textAlign: "center",
                border: `1px solid ${border.primary}`,
                color: fg.primary,
                borderRadius: radiusTokens.sm ?? 8,
                py: 1.1,
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Cancel
            </Box>
          </Stack>
        </Box>
      </Box>
    )
  );
}
