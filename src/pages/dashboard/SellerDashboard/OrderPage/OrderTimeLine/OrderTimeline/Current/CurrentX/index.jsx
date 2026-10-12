import { Box } from "@mui/material";

import CurrentXPart1 from "./CurrentXPart1";
import Current from "./Current";
import StepLabel from "./StepLabel";
import Node from "./Node";
import Connector from "./Connector";

export default function CurrentX({ active, activeColor, bg, border, cancelColor, done, fg, i, isCancelled, isLast, status, step, successColor }) {
  return (
    <Box
      key={step}
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Connector */}
      <Connector border={border} done={done} i={i} isLast={isLast} successColor={successColor} />
    
      {/* Node */}
      <Node active={active} activeColor={activeColor} bg={bg} border={border} cancelColor={cancelColor} done={done} i={i} isCancelled={isCancelled} successColor={successColor} />
    
      {/* Step label */}
      <StepLabel active={active} done={done} fg={fg} i={i} step={step} />
    
      <Current active={active} activeColor={activeColor} />
    
      <CurrentXPart1 cancelColor={cancelColor} i={i} isCancelled={isCancelled} status={status} />
    </Box>
  );
}
