// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, typefaces, radiusTokens } from "@/lib/theme";
import { ringPop } from "../data";
import { CheckmarkCircleFilled } from "@fluentui/react-icons";

export default function WeVeGot({ bg, border, fg, main, navigate, orderId, ticketId }) {
  return (
    <Box
      sx={{
        backgroundColor: bg.primary,
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: spacingTokens.md,
      }}
    >
      <Stack
        alignItems="center"
        textAlign="center"
        gap={1.6}
        sx={{ maxWidth: 420 }}
      >
        <Box
          sx={{
            width: 84,
            height: 84,
            borderRadius: "50%",
            backgroundColor: `${main.primary}14`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: `${ringPop} 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both`,
          }}
        >
          <CheckmarkCircleFilled
            style={{ fontSize: 42, color: main.primary }}
          />
        </Box>
        <Typography
          sx={{
            fontFamily: typefaces.display,
            fontWeight: 700,
            fontSize: 22,
            color: fg.primary,
          }}
        >
          We've got your report
        </Typography>
        <Typography
          sx={{ fontSize: 14, color: fg.secondary, lineHeight: 1.6 }}
        >
          Ticket <b style={{ color: fg.primary }}>{ticketId}</b> has been
          opened for order {orderId}. Our team typically responds within 24
          hours.
        </Typography>
        <Stack direction="row" gap={1.4} sx={{ mt: 1 }}>
          <Box
            onClick={() => navigate("/support/chat", { state: { orderId } })}
            sx={{
              backgroundColor: main.primary,
              color: "#fff",
              borderRadius: radiusTokens.md,
              px: 2.6,
              py: 1.1,
              cursor: "pointer",
              fontFamily: typefaces.primary,
              fontWeight: 700,
              fontSize: 13.5,
            }}
          >
            Chat with support now
          </Box>
          <Box
            onClick={() => navigate(-1)}
            sx={{
              border: `1px solid ${border.primary}`,
              color: fg.primary,
              borderRadius: radiusTokens.md,
              px: 2.6,
              py: 1.1,
              cursor: "pointer",
              fontFamily: typefaces.primary,
              fontWeight: 700,
              fontSize: 13.5,
            }}
          >
            Back to order
          </Box>
        </Stack>
      </Stack>
    </Box>
  );
}
