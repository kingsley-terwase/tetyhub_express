// @ts-nocheck
import { Box } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import RightOrderRecap from "./RightOrderRecap";
import LeftTimeline from "./LeftTimeline";

export default function WhatHappensNext({ bg, border, fg, itemCount, items, main, navigate, schedule, total }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "7fr 5fr" },
        gap: spacingTokens.xl,
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pb: { xs: 6, md: 8 },
        maxWidth: 1100,
        mx: "auto",
      }}
    >
      {/* ---------------- LEFT: timeline ---------------- */}
      <LeftTimeline bg={bg} border={border} fg={fg} main={main} schedule={schedule} />
    
      {/* ---------------- RIGHT: order recap + actions ---------------- */}
      <RightOrderRecap border={border} fg={fg} itemCount={itemCount} items={items} main={main} navigate={navigate} total={total} />
    </Box>
  );
}
