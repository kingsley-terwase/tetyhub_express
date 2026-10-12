// @ts-nocheck
import { useState } from "react";
import { Box, Typography, Stack } from "@mui/material";
import { radiusTokens, typefaces } from "@/lib/theme";
import { Location24Regular } from "@fluentui/react-icons";
import { STATES, AREAS_BY_STATE } from "../data";
import { useDispatchCountdown } from "../lib";

import ReturnPolicy from "./ReturnPolicy";
import DeliveryReturnsPart2 from "./DeliveryReturnsPart2";
import DeliveryReturnsPart1 from "./DeliveryReturnsPart1";
import TetyhubExpress from "./TetyhubExpress";

function DeliveryReturns({ border, fg, main, bg }) {
  const [state, setState] = useState(STATES[0]);
  const [area, setArea] = useState(AREAS_BY_STATE[STATES[0]][0]);
  const countdownLabel = useDispatchCountdown();

  const handleStateChange = (newState) => {
    setState(newState);
    setArea(AREAS_BY_STATE[newState][0]);
  };

  return (
    <Box
      sx={{
        border: `1px solid ${border.primary}`,
        borderRadius: radiusTokens.sm,
        p: 1.4,
      }}
    >
      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontSize: 12.5,
          fontWeight: 700,
          color: fg.primary,
          mb: 1,
        }}
      >
        Delivery & Returns
      </Typography>

      <TetyhubExpress fg={fg} main={main} />

      <Stack direction="row" alignItems="center" gap={0.6} sx={{ mb: 0.8 }}>
        <Location24Regular style={{ fontSize: 15, color: fg.secondary }} />
        <Typography
          sx={{
            fontFamily: typefaces.primary,
            fontSize: 11.5,
            fontWeight: 700,
            color: fg.secondary,
          }}
        >
          Choose your location
        </Typography>
      </Stack>

      <DeliveryReturnsPart1 area={area} handleStateChange={handleStateChange} setArea={setArea} state={state} />

      <DeliveryReturnsPart2 border={border} countdownLabel={countdownLabel} fg={fg} main={main} />

      <ReturnPolicy border={border} fg={fg} main={main} />
    </Box>
  );
}

export default DeliveryReturns;
