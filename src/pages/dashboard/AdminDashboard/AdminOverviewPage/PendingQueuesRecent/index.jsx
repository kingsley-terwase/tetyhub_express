// @ts-nocheck
import { Stack } from "@mui/material";

import PendingQueuesRecentPart2 from "./PendingQueuesRecentPart2";
import PendingQueuesRecentPart1 from "./PendingQueuesRecentPart1";
import Waiting from "./Waiting";

export default function PendingQueuesRecent({ border, fg, main, navigate }) {
  return (
    <Stack direction={{ xs: "column", lg: "row" }} gap={{ xs: 1.4, sm: 1.6 }}>
      <Waiting border={border} fg={fg} main={main} navigate={navigate} />
    
      <PendingQueuesRecentPart1 border={border} fg={fg} main={main} navigate={navigate} />
    
      <PendingQueuesRecentPart2 border={border} fg={fg} main={main} navigate={navigate} />
    </Stack>
  );
}
