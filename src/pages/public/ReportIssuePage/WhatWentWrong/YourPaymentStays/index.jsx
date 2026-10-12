// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { ShieldCheckmark24Regular } from "@fluentui/react-icons";

export default function YourPaymentStays({ fg }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="center"
      gap={0.7}
      sx={{ mt: 0.6 }}
    >
      <ShieldCheckmark24Regular
        style={{ fontSize: 14, color: fg.tertiary }}
      />
      <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
        Your payment stays protected while we look into this
      </Typography>
    </Stack>
  );
}
