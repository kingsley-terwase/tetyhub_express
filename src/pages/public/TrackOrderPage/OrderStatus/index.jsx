// @ts-nocheck
import { Box } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import Right from "./Right";
import Left from "./Left";

export default function OrderStatus({ address, bg, border, cancelled, confirmReschedule, downloadReceipt, fg, itemCount, items, main, navigate, newDate, newTime, orderId, rescheduled, schedule, setNewDate, setNewTime, setShowCall, setShowCancel, setShowHelp, setShowMessage, setShowReschedule, showReschedule, stageIndex, total }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "7.2fr 4.8fr" },
        gap: spacingTokens.xl,
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pb: { xs: 6, md: 8 },
        maxWidth: 1140,
        mx: "auto",
      }}
    >
      {/* ---------------- LEFT ---------------- */}
      <Left address={address} bg={bg} border={border} cancelled={cancelled} confirmReschedule={confirmReschedule} fg={fg} main={main} newDate={newDate} newTime={newTime} rescheduled={rescheduled} schedule={schedule} setNewDate={setNewDate} setNewTime={setNewTime} setShowCall={setShowCall} setShowHelp={setShowHelp} setShowMessage={setShowMessage} setShowReschedule={setShowReschedule} showReschedule={showReschedule} stageIndex={stageIndex} />
    
      {/* ---------------- RIGHT ---------------- */}
      <Right border={border} cancelled={cancelled} downloadReceipt={downloadReceipt} fg={fg} itemCount={itemCount} items={items} main={main} navigate={navigate} orderId={orderId} setShowCancel={setShowCancel} stageIndex={stageIndex} total={total} />
    </Box>
  );
}
