// @ts-nocheck
import { Stack, Typography, Button } from "@mui/material";
import { CheckmarkCircle24Filled } from "@fluentui/react-icons";
import { typefaces, radiusTokens } from "@/lib/theme";

export default function PasswordUpdated({ fg, main, navigate }) {
  return (
    <Stack alignItems="center" gap={1.6} sx={{ py: 2, textAlign: "center" }}>
        <CheckmarkCircle24Filled style={{ fontSize: 40, color: main.primary }} />
        <Typography sx={{ fontFamily: typefaces.primary, fontSize: 15, fontWeight: 700, color: fg.primary }}>
            Password updated
        </Typography>
        <Typography sx={{ fontFamily: typefaces.primary, fontSize: 13, color: fg.secondary, maxWidth: 320 }}>
            Your password has been reset. You can now sign in with your new password.
        </Typography>
        <Button
            onClick={() => navigate("/login")}
            variant="contained"
            sx={{
                mt: 1,
                backgroundColor: main.primary,
                borderRadius: radiusTokens.md,
                textTransform: "none",
                fontFamily: typefaces.primary,
                fontWeight: 700,
                px: 3,
            }}
        >
            Go to sign in
        </Button>
    </Stack>
  );
}
