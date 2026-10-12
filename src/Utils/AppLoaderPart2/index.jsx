// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { ringSpin, breathe, fadeUp } from "../data";
import { typefaces } from "@/lib/theme";
import { surfaces } from "@/config/brand";

export default function AppLoaderPart2({ brand, brandAccent, primary, tagline }) {
  return (
    <Stack alignItems="center" sx={{ position: "relative", zIndex: 1 }}>
      {/* logo mark with spinning ring */}
      <Box sx={{ position: "relative", width: 86, height: 86, mb: 3.5 }}>
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            border: "7px solid transparent",
            borderTopColor: primary,
            borderRightColor: `${primary}55`,
            animation: `${ringSpin} 1s linear infinite`,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 10,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${primary}, ${primary}cc)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 8px 24px ${primary}40`,
            animation: `${breathe} 2.4s ease-in-out infinite`,
          }}
        >
          <Typography
            sx={{
              fontFamily: typefaces.display,
              fontWeight: 700,
              fontSize: 36,
              color: "#fff",
              letterSpacing: "-0.02em",
            }}
          >
            T
          </Typography>
        </Box>
      </Box>
    
      {/* wordmark */}
      <Stack
        direction="row"
        sx={{ animation: `${fadeUp} 0.5s ease-out 0.15s both` }}
      >
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontWeight: 800,
            fontSize: 26,
            color: surfaces.light.text,
            letterSpacing: "-0.01em",
          }}
        >
          {brand}
        </Typography>
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontWeight: 800,
            fontSize: 26,
            color: primary,
            letterSpacing: "-0.01em",
          }}
        >
          {brandAccent}
        </Typography>
      </Stack>
    
      {tagline && (
        <Typography
          sx={{
            fontSize: 13,
            color: surfaces.light.textSecondary,
            fontFamily: typefaces.primary,
            mt: 0.8,
            animation: `${fadeUp} 0.5s ease-out 0.3s both`,
          }}
        >
          {tagline}
        </Typography>
      )}
    </Stack>
  );
}
