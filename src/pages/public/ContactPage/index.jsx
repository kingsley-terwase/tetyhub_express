// @ts-nocheck

import { Box } from "@mui/material";

import { useContactPage } from "./useContactPage";
import MessageSent from "./MessageSent";
import GetInTouch from "./GetInTouch";

export default function ContactPage() {
  const { bg, border, fg, form, handleSubmit, inputSx, main, setSubmitted, submitted, update } = useContactPage();

  return (
    <Box sx={{ backgroundColor: bg.primary }}>
      <GetInTouch fg={fg} main={main} />

      <MessageSent bg={bg} border={border} fg={fg} form={form} handleSubmit={handleSubmit} inputSx={inputSx} main={main} setSubmitted={setSubmitted} submitted={submitted} update={update} />
    </Box>
  );
}
