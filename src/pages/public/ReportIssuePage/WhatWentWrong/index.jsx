// @ts-nocheck
import { Box, Typography, Stack } from "@mui/material";
import { spacingTokens } from "@/lib/theme";

import { Clock24Regular } from "@fluentui/react-icons";
import YourPaymentStays from "./YourPaymentStays";
import SubmitReport from "./SubmitReport";
import ContactPreference from "./ContactPreference";
import Description from "./Description";
import Category from "./Category";

export default function WhatWentWrong({ border, canSubmit, category, description, email, fg, handleSubmit, main, setCategory, setDescription, setEmail }) {
  return (
    <Box
      sx={{
        px: { xs: spacingTokens.md, md: spacingTokens.xl },
        pb: { xs: 6, md: 8 },
        maxWidth: 640,
        mx: "auto",
      }}
    >
      {/* category */}
      <Category border={border} category={category} fg={fg} main={main} setCategory={setCategory} />
    
      {/* description */}
      <Description border={border} description={description} fg={fg} setDescription={setDescription} />
    
      {/* contact preference */}
      <ContactPreference border={border} email={email} fg={fg} setEmail={setEmail} />
    
      <SubmitReport border={border} canSubmit={canSubmit} handleSubmit={handleSubmit} main={main} />
    
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        gap={0.8}
        sx={{ mt: 2.2 }}
      >
        <Clock24Regular style={{ fontSize: 14, color: fg.tertiary }} />
        <Typography sx={{ fontSize: 11.5, color: fg.tertiary }}>
          Most reports get a first response within 24 hours
        </Typography>
      </Stack>
      <YourPaymentStays fg={fg} />
    </Box>
  );
}
