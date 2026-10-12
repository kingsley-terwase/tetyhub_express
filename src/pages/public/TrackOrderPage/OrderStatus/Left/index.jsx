// @ts-nocheck
import { Stack } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import Help from "./Help";
import BookingDetails from "./BookingDetails";
import ProviderCard from "./ProviderCard";
import StatusTimeline from "./StatusTimeline";

export default function Left({ address, bg, border, cancelled, confirmReschedule, fg, main, newDate, newTime, rescheduled, schedule, setNewDate, setNewTime, setShowCall, setShowHelp, setShowMessage, setShowReschedule, showReschedule, stageIndex }) {
  return (
    <Stack gap={spacingTokens.md} sx={{ minWidth: 0 }}>
      {/* status timeline */}
      <StatusTimeline bg={bg} border={border} cancelled={cancelled} fg={fg} main={main} newDate={newDate} newTime={newTime} rescheduled={rescheduled} schedule={schedule} stageIndex={stageIndex} />
    
      {/* provider card */}
      <ProviderCard border={border} fg={fg} main={main} setShowCall={setShowCall} setShowMessage={setShowMessage} />
    
      {/* booking details */}
      <BookingDetails address={address} bg={bg} border={border} cancelled={cancelled} confirmReschedule={confirmReschedule} fg={fg} main={main} newDate={newDate} newTime={newTime} rescheduled={rescheduled} schedule={schedule} setNewDate={setNewDate} setNewTime={setNewTime} setShowReschedule={setShowReschedule} showReschedule={showReschedule} />
    
      {/* help */}
      <Help fg={fg} main={main} setShowHelp={setShowHelp} />
    </Stack>
  );
}
