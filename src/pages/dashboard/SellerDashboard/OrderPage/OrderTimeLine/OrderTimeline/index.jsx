import { useColor } from "@/contexts/color";
import { Box, Stack } from "@mui/material";

import { statusStepMap } from "../data";
import Current from "./Current";

// @ts-ignore
export function OrderTimeline({ status }) {
  const { main, fg, border, bg, status: s } = useColor();

  const currentStep = statusStepMap[status] ?? 0;
  const isCancelled = status === "cancelled" || status === "refunded";
  const successColor = s?.success?.primary ?? main.success;
  const cancelColor = s?.error?.primary ?? main.error;
  const activeColor = isCancelled ? cancelColor : successColor;

  return (
    <Box sx={{ py: 1.5, px: 1 }}>
      <Stack direction="row" alignItems="flex-start">
        <Current activeColor={activeColor} bg={bg} border={border} cancelColor={cancelColor} currentStep={currentStep} fg={fg} isCancelled={isCancelled} status={status} successColor={successColor} />
      </Stack>
    </Box>
  );
}

export default OrderTimeline;
