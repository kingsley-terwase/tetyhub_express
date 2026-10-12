// @ts-nocheck
import { Box, Stack, Typography } from "@mui/material";
import { reveal } from "../lib";
import { Sparkle24Filled } from "@fluentui/react-icons";
import { AMBER, STATS } from "../constants";
import { typefaces } from "@/lib/theme";
import MarketplacePulse from "../MarketPlacePulse";
import Stat from "../Stat";

export default function TheMarketplaceFor() {
  return (
    <Box sx={{ position: "relative", zIndex: 1 }}>
      <Stack
        direction="row"
        alignItems="center"
        gap={0.6}
        sx={{ mb: 2, ...reveal(80) }}
      >
        <Sparkle24Filled style={{ fontSize: 14, color: AMBER }} />
        <Typography
          sx={{
            fontFamily: typefaces.tertiary,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: AMBER,
          }}
        >
          THE MARKETPLACE FOR EVERYONE
        </Typography>
      </Stack>
    
      {/* Headline: "WHERE BUYERS & SELLERS" wraps inline together;
          "MEET" is the oversized gradient payoff on its own line. */}
      <Stack sx={{ mb: 3.5, maxWidth: 480, ...reveal(160) }}>
        <Stack direction="row" flexWrap="wrap" alignItems="baseline" columnGap={1.2}>
          <Typography
            sx={{
               fontFamily: typefaces.tertiary,
              fontSize: { md: 32, lg: 50 },
              fontWeight: 700,
              lineHeight: 1.15,
              color: "#fff",
            }}
          >
            WHERE   BUYERS 
             &amp; SELLERS MEET
          </Typography>
         
        </Stack>
      </Stack>
    
     
      <Box sx={reveal(320)}>
        <MarketplacePulse />
      </Box>
    
      <Box sx={{ height: "1px", backgroundColor: "rgba(255,255,255,0.14)", mb: 3, ...reveal(360) }} />
    
      <Stack direction="row" gap={4} sx={reveal(400)}>
        {STATS.map((s) => (
          <Stat key={s.label} stat={s} />
        ))}
      </Stack>
    </Box>
  );
}
