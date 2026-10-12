// @ts-nocheck
import { Stack, Box, Typography } from "@mui/material";
import { Logo } from "@/components/brand";
import { reveal } from "../lib";

import { AMBER, FONT } from "../constants";
import { livePulse } from "../data";

export default function HeaderRowWordmark({ main, navigate }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={{ position: "relative", zIndex: 1, mb: 6, ...reveal(0) }}
    >
      <Logo inverse size={36} onClick={() => navigate("/")} />
    
      <Stack
        direction="row"
        alignItems="center"
        gap={0.7}
        sx={{
          px: 1.4,
          py: 0.6,
          borderRadius: "999px",
          border: "1px solid rgba(255,255,255,0.18)",
          backgroundColor: "rgba(255,255,255,0.06)",
        }}
      >
        <Box
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: AMBER,
            animation: `${livePulse} 1.6s ease-in-out infinite`,
            "@media (prefers-reduced-motion: reduce)": { animation: "none" },
          }}
        />
        <Typography
          sx={{
            fontFamily: FONT,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: "#fff",
          }}
        >
          LIVE MARKETPLACE
        </Typography>
      </Stack>
    </Stack>
  );
}
