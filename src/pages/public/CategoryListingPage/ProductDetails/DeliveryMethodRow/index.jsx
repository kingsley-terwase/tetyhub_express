// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";

function DeliveryMethodRow({
  icon: Icon,
  title,
  fee,
  dateRange,
  countdownLabel,
  fg,
  main,
  border,
}) {
  return (
    <Stack
      direction="row"
      gap={1.2}
      sx={{ py: 1.2, borderBottom: `1px solid ${border.primary}` }}
    >
      <Box
        sx={{
          width: 34,
          height: 34,
          borderRadius: radiusTokens.sm,
          border: `1px solid ${border.primary}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Icon style={{ fontSize: 17, color: fg.secondary }} />
      </Box>
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 12.5,
              fontWeight: 700,
              color: fg.primary,
            }}
          >
            {title}
          </Typography>
          <Typography
            sx={{
              fontFamily: typefaces.primary,
              fontSize: 11.5,
              color: main.primary,
              fontWeight: 600,
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            Details
          </Typography>
        </Stack>
        <Typography
          sx={{ fontFamily: typefaces.primary, fontSize: 11.5, color: fg.tertiary }}
        >
          Delivery Fees ₦{fee.toLocaleString()}
        </Typography>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 11,
            color: fg.tertiary,
            mt: 0.3,
          }}
        >
          Ready for delivery between <b>{dateRange}</b> if you place your order
          within {countdownLabel}
        </Typography>
      </Box>
    </Stack>
  );
}

export default DeliveryMethodRow;
