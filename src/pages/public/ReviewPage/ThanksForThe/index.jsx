// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { spacingTokens, typefaces, radiusTokens } from "@/lib/theme";
import { rippleOut, bounceIn, fadeUp } from "../data";
import ConfettiBurst from "../ConfettiBurst";
import { CheckmarkCircleFilled } from "@fluentui/react-icons";
import { money } from "../lib";

export default function ThanksForThe({ bg, fg, main, navigate, provider, tipAmount }) {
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
        sx={{ maxWidth: 400 }}
      >
        <Box
          sx={{
            position: "relative",
            width: 84,
            height: 84,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* ripple rings — fire once, staggered, then stay gone */}
          {[0, 0.18, 0.36].map((delay, i) => (
            <Box
              key={i}
              sx={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                border: `2px solid ${main.primary}`,
                opacity: 0,
                animation: `${rippleOut} 1.1s ease-out ${delay + 0.15}s forwards`,
              }}
            />
          ))}
    
          {/* one-time confetti burst */}
          <ConfettiBurst />
    
          <Box
            sx={{
              width: 84,
              height: 84,
              borderRadius: "50%",
              backgroundColor: `${main.primary}14`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: `${bounceIn} 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both`,
            }}
          >
            <CheckmarkCircleFilled style={{ fontSize: 82, color: "green" }} />
          </Box>
        </Box>
        <Typography
          sx={{
            fontFamily: typefaces.display,
            fontWeight: 700,
            fontSize: 32,
            color: fg.primary,
            animation: `${fadeUp} 0.4s ease-out 0.3s both`,
          }}
        >
          Thanks for the feedback
        </Typography>
        <Typography
          sx={{
            fontSize: 14,
            color: fg.secondary,
            lineHeight: 1.6,
            animation: `${fadeUp} 0.4s ease-out 0.38s both`,
          }}
        >
          Your review helps other buyers choose {provider.name} with
          confidence
          {tipAmount > 0
            ? ` — and your ${money(tipAmount)} tip has been sent their way.`
            : "."}
        </Typography>
        <Box
          onClick={() => navigate("/cart")}
          sx={{
            mt: 1,
            backgroundColor: main.primary,
            color: "#fff",
            borderRadius: radiusTokens.md,
            px: 3,
            py: 1.2,
            cursor: "pointer",
            fontFamily: typefaces.primary,
            fontWeight: 700,
            fontSize: 14,
            animation: `${fadeUp} 0.4s ease-out 0.46s both`,
          }}
        >
          Back to my orders
        </Box>
      </Stack>
    </Box>
  );
}
