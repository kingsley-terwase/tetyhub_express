// @ts-nocheck
import { Box, Typography } from "@mui/material";
import { radiusTokens, spacingTokens, typefaces } from "@/lib/theme";
import { fadeUp } from "../../../data";

import RescheduledTo from "./RescheduledTo";
import ThisBookingWas from "./ThisBookingWas";

export default function StatusTimeline({ bg, border, cancelled, fg, main, newDate, newTime, rescheduled, schedule, stageIndex }) {
  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.md,
        p: spacingTokens.md,
        animation: `${fadeUp} 0.35s ease-out both`,
      }}
    >
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 15,
          fontWeight: 800,
          color: fg.primary,
          mb: 3,
        }}
      >
        Order status
      </Typography>
    
      <ThisBookingWas bg={bg} border={border} cancelled={cancelled} fg={fg} main={main} stageIndex={stageIndex} />
    
      <RescheduledTo bg={bg} cancelled={cancelled} fg={fg} main={main} newDate={newDate} newTime={newTime} rescheduled={rescheduled} schedule={schedule} />
    </Box>
  );
}
