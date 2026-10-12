// @ts-nocheck
import { Stack } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import Step3Payment from "./Step3Payment";
import Step2Schedule from "./Step2Schedule";
import Step1Contact from "./Step1Contact";

export default function LeftSteps({ bg, border, card, contact, contactComplete, contactSaved, editingContact, editingSchedule, fg, main, payment, saveContact, saveSchedule, schedule, scheduleComplete, scheduleSaved, setCard, setContact, setEditingContact, setEditingSchedule, setPayment, setSchedule }) {
  return (
    <Stack gap={{ xs: 1.6, sm: spacingTokens.md ?? 2 }} sx={{ minWidth: 0, order: { xs: 2, md: 1 } }}>
      {/* STEP 1 — contact + address */}
      <Step1Contact border={border} contact={contact} contactComplete={contactComplete} contactSaved={contactSaved} editingContact={editingContact} fg={fg} main={main} saveContact={saveContact} setContact={setContact} setEditingContact={setEditingContact} />
    
      {/* STEP 2 — schedule */}
      <Step2Schedule border={border} contactSaved={contactSaved} editingSchedule={editingSchedule} fg={fg} main={main} saveSchedule={saveSchedule} schedule={schedule} scheduleComplete={scheduleComplete} scheduleSaved={scheduleSaved} setEditingSchedule={setEditingSchedule} setSchedule={setSchedule} />
    
      {/* STEP 3 — payment */}
      <Step3Payment bg={bg} border={border} card={card} fg={fg} main={main} payment={payment} scheduleSaved={scheduleSaved} setCard={setCard} setPayment={setPayment} />
    </Stack>
  );
}
