// @ts-nocheck
import { Stack, Typography } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import { ShieldCheckmark24Regular } from "@fluentui/react-icons";
import MarkAsComplete from "./MarkAsComplete";
import CancelThisBooking from "./CancelThisBooking";
import OrderSummary from "./OrderSummary";

export default function Right({ border, cancelled, downloadReceipt, fg, itemCount, items, main, navigate, orderId, setShowCancel, stageIndex, total }) {
  return (
    <Stack gap={spacingTokens.md}>
      <OrderSummary border={border} downloadReceipt={downloadReceipt} fg={fg} itemCount={itemCount} items={items} main={main} total={total} />
    
      <CancelThisBooking border={border} cancelled={cancelled} setShowCancel={setShowCancel} stageIndex={stageIndex} />
    
      <MarkAsComplete cancelled={cancelled} items={items} main={main} navigate={navigate} orderId={orderId} stageIndex={stageIndex} />
    
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        gap={0.7}
      >
        <ShieldCheckmark24Regular
          style={{ fontSize: 14, color: fg.tertiary }}
        />
        <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
          Payment held securely until the job is marked complete
        </Typography>
      </Stack>
    </Stack>
  );
}
