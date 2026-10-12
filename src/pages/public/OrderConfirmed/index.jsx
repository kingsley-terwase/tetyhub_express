// @ts-nocheck

import { Box } from "@mui/material";

import { useOrderConfirmedPage } from "./useOrderConfirmedPage";
import WhatHappensNext from "./WhatHappensNext";
import SuccessHeader from "./SuccessHeader";

export default function OrderConfirmedPage() {
  const { bg, border, contact, fg, itemCount, items, main, navigate, orderId, schedule, total } = useOrderConfirmedPage();

  return (
    <Box sx={{ backgroundColor: bg.primary, minHeight: "80vh" }}>
      {/* success header */}
      <SuccessHeader border={border} contact={contact} fg={fg} main={main} orderId={orderId} />

      <WhatHappensNext bg={bg} border={border} fg={fg} itemCount={itemCount} items={items} main={main} navigate={navigate} schedule={schedule} total={total} />
    </Box>
  );
}
