// @ts-nocheck
import { Button } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";

export default function SignIn({ loading, main }) {
  return (
    <Button
      fullWidth
      type="submit"
      variant="contained"
      size="large"
      disabled={loading}
      sx={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: main.primary,
        borderRadius: radiusTokens.md,
        textTransform: "none",
        fontFamily: typefaces.tertiary,
        fontWeight: 700,
        letterSpacing: "0.04em",
        py: 1.3,
        mt: 1,
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: `0 12px 24px -10px ${main.primary}88`,
        },
        "&:hover::after": { left: "130%" },
        "&::after": {
          content: '""',
          position: "absolute",
          top: 0,
          left: "-60%",
          width: "40%",
          height: "100%",
          background:
            "linear-gradient(120deg, transparent, rgba(255,255,255,0.35), transparent)",
          transform: "skewX(-20deg)",
          transition: "left 0.6s ease",
        },
      }}
    >
      Sign In →
    </Button>
  );
}
