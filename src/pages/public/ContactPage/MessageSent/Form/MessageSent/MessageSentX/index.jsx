// @ts-nocheck
import { Stack, Typography, Button } from "@mui/material";
import { CheckmarkCircleFilled } from "@fluentui/react-icons";
import { palette, typefaces } from "@/lib/theme";

export default function MessageSentX({ fg, main, setSubmitted }) {
  return (
    <Stack
      alignItems="center"
      textAlign="center"
      gap={1.5}
      sx={{ py: 6 }}
    >
      <CheckmarkCircleFilled
        style={{ fontSize: 44, color: palette.success }}
      />
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 18,
          fontWeight: 700,
          color: fg.primary,
        }}
      >
        Message sent
      </Typography>
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 13.5,
          color: fg.secondary,
        }}
      >
        We'll get back to you within 24 hours.
      </Typography>
      <Button
        onClick={() => setSubmitted(false)}
        sx={{
          mt: 1,
          textTransform: "none",
          fontFamily: typefaces.primary,
          fontWeight: 700,
          color: main.primary,
        }}
      >
        Send another message
      </Button>
    </Stack>
  );
}
