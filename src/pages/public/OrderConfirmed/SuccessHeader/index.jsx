// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { spacingTokens, typefaces, radiusTokens } from "@/lib/theme";
import { ringPop } from "../data";
import { CheckmarkCircleFilled, Copy24Regular } from "@fluentui/react-icons";

export default function SuccessHeader({ border, contact, fg, main, orderId }) {
  return (
    <Box
      sx={{
        textAlign: "center",
        px: spacingTokens.md,
        pt: { xs: 6, md: 8 },
        pb: { xs: 4, md: 5 },
      }}
    >
      <Box
        sx={{
          width: 88,
          height: 88,
          borderRadius: "50%",
          backgroundColor: `${main.primary}14`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mx: "auto",
          mb: 2.5,
          animation: `${ringPop} 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) both`,
        }}
      >
        <CheckmarkCircleFilled style={{ fontSize: 46, color: "green" }} />
      </Box>
      <Typography
        sx={{
          fontFamily: typefaces.display,
          fontWeight: 700,
          fontSize: { xs: 24, md: 42 },
          color: fg.primary,
          mb: 1,
        }}
      >
        Order confirmed
      </Typography>
      <Typography
        sx={{
          fontSize: 14.5,
          color: fg.secondary,
          maxWidth: 460,
          mx: "auto",
          lineHeight: 1.6,
        }}
      >
        Thanks — your booking is in. A confirmation has been sent to{" "}
        <b style={{ color: fg.primary }}>{contact.email}</b>.
      </Typography>
    
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        gap={0.8}
        sx={{
          mt: 2.5,
          display: "inline-flex",
          border: `1px solid ${border.primary}`,
          borderRadius: radiusTokens.full ?? 999,
          px: 2,
          py: 0.8,
        }}
      >
        <Typography sx={{ fontSize: 12.5, color: fg.secondary }}>
          Order
        </Typography>
        <Typography
          sx={{ fontSize: 12.5, fontWeight: 700, color: fg.primary }}
        >
          {orderId}
        </Typography>
        <Copy24Regular
          style={{ fontSize: 14, color: fg.tertiary, cursor: "pointer" }}
        />
      </Stack>
    </Box>
  );
}
