// @ts-nocheck
import Overlay from "../Overlay";
import { Typography, Stack, Box } from "@mui/material";
import { typefaces, palette, radiusTokens } from "@/lib/theme";

export default function ModalCancel({ border, confirmCancel, fg, setShowCancel, showCancel }) {
  return (
    showCancel && (
      <Overlay onClose={() => setShowCancel(false)}>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 16,
            fontWeight: 800,
            color: fg.primary,
            mb: 1,
          }}
        >
          Cancel this booking?
        </Typography>
        <Typography
          sx={{ fontSize: 13, color: fg.secondary, lineHeight: 1.6, mb: 2.5 }}
        >
          You're within the free-cancellation window, so you'll get a full
          refund to your original payment method within 3–5 business days.
        </Typography>
        <Stack direction="row" gap={1}>
          <Box
            onClick={confirmCancel}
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
            Yes, cancel
          </Box>
          <Box
            onClick={() => setShowCancel(false)}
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
            Keep booking
          </Box>
        </Stack>
      </Overlay>
    )
  );
}
