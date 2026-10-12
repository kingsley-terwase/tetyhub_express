// @ts-nocheck
import { Box, Stack } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import ContactInfo from "./ContactInfo";
import Form from "./Form";

export default function MessageSent({ bg, border, fg, form, handleSubmit, inputSx, main, setSubmitted, submitted, update }) {
  return (
    <Box sx={{ px: { xs: spacingTokens.md, md: spacingTokens.xl }, pb: 10 }}>
      <Stack direction={{ xs: "column", md: "row" }} gap={4}>
        {/* form */}
        <Form bg={bg} border={border} fg={fg} form={form} handleSubmit={handleSubmit} inputSx={inputSx} main={main} setSubmitted={setSubmitted} submitted={submitted} update={update} />
    
        {/* contact info */}
        <ContactInfo bg={bg} border={border} fg={fg} />
      </Stack>
    </Box>
  );
}
