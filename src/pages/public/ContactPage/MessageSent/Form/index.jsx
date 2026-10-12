// @ts-nocheck
import { Box } from "@mui/material";
import { radiusTokens } from "@/lib/theme";

import MessageSent from "./MessageSent";

export default function Form({ bg, border, fg, form, handleSubmit, inputSx, main, setSubmitted, submitted, update }) {
  return (
    <Box
      data-aos="fade-right"
      sx={{
        flex: "1.3 1 400px",
        borderRadius: radiusTokens.lg,
        border: `1px solid ${border.primary}`,
        backgroundColor: bg.secondary,
        p: { xs: 3, md: 4 },
      }}
    >
      <MessageSent border={border} fg={fg} form={form} handleSubmit={handleSubmit} inputSx={inputSx} main={main} setSubmitted={setSubmitted} submitted={submitted} update={update} />
    </Box>
  );
}
