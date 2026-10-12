// @ts-nocheck

import { Box } from "@mui/material";

import { useTrackOrderPage } from "./useTrackOrderPage";
import Toast from "./Toast";
import ModalGetHelp from "./ModalGetHelp";
import ModalCallProvider from "./ModalCallProvider";
import ModalMessageProvider from "./ModalMessageProvider";
import ModalCancel from "./ModalCancel";
import OrderStatus from "./OrderStatus";
import Header from "./Header";

export default function TrackOrderPage() {
  const { address, bg, border, cancelled, confirmCancel, confirmReschedule, copied, copyNumber, downloadReceipt, draft, fg, itemCount, items, main, navigate, newDate, newTime, orderId, rescheduled, schedule, sendMessage, setDraft, setNewDate, setNewTime, setShowCall, setShowCancel, setShowHelp, setShowMessage, setShowReschedule, showCall, showCancel, showHelp, showMessage, showReschedule, stageIndex, thread, toast, total } = useTrackOrderPage();

  return (
    <Box sx={{ backgroundColor: bg.primary, position: "relative" }}>
      {/* header */}
      <Header cancelled={cancelled} fg={fg} main={main} orderId={orderId} stageIndex={stageIndex} />

      <OrderStatus address={address} bg={bg} border={border} cancelled={cancelled} confirmReschedule={confirmReschedule} downloadReceipt={downloadReceipt} fg={fg} itemCount={itemCount} items={items} main={main} navigate={navigate} newDate={newDate} newTime={newTime} orderId={orderId} rescheduled={rescheduled} schedule={schedule} setNewDate={setNewDate} setNewTime={setNewTime} setShowCall={setShowCall} setShowCancel={setShowCancel} setShowHelp={setShowHelp} setShowMessage={setShowMessage} setShowReschedule={setShowReschedule} showReschedule={showReschedule} stageIndex={stageIndex} total={total} />

      {/* ---------------- MODAL: cancel ---------------- */}
      <ModalCancel border={border} confirmCancel={confirmCancel} fg={fg} setShowCancel={setShowCancel} showCancel={showCancel} />

      {/* ---------------- MODAL: message provider ---------------- */}
      <ModalMessageProvider bg={bg} border={border} draft={draft} fg={fg} main={main} sendMessage={sendMessage} setDraft={setDraft} setShowMessage={setShowMessage} showMessage={showMessage} thread={thread} />

      {/* ---------------- MODAL: call provider ---------------- */}
      <ModalCallProvider border={border} copied={copied} copyNumber={copyNumber} fg={fg} main={main} setShowCall={setShowCall} showCall={showCall} />

      {/* ---------------- MODAL: get help ---------------- */}
      <ModalGetHelp border={border} fg={fg} main={main} navigate={navigate} orderId={orderId} setShowHelp={setShowHelp} showHelp={showHelp} />

      {/* ---------------- TOAST ---------------- */}
      <Toast bg={bg} fg={fg} toast={toast} />
    </Box>
  );
}
