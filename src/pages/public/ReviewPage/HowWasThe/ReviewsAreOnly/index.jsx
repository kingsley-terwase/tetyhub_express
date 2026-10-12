// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { ShieldCheckmark24Regular } from "@fluentui/react-icons";

export default function ReviewsAreOnly({ fg }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="center"
      gap={0.7}
      sx={{ mt: 2.5 }}
    >
      <ShieldCheckmark24Regular
        style={{ fontSize: 14, color: fg.tertiary }}
      />
      <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
        Reviews are only accepted from confirmed bookings
      </Typography>
    </Stack>
  );
}
