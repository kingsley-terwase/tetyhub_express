// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { PageHeader } from "../data";
import { typefaces } from "@/lib/theme";

import AnnouncementsPagePart1 from "./AnnouncementsPagePart1";
import ComposeANew from "./ComposeANew";

export default function AnnouncementsPage() {
  const { fg, border, main } = useColor();
  const [audience, setAudience] = useState("all");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  return (
    <Box>
      <PageHeader
        title="Announcements"
        subtitle="Send a notice to sellers, buyers, or everyone at once."
      />

      <ComposeANew audience={audience} border={border} fg={fg} main={main} message={message} setAudience={setAudience} setMessage={setMessage} setTitle={setTitle} title={title} />

      <Typography
        sx={{
          fontFamily: typefaces.primary,
          fontWeight: 800,
          fontSize: 14,
          color: fg.primary,
          mb: 1.4,
        }}
      >
        Sent history
      </Typography>

      <AnnouncementsPagePart1 border={border} fg={fg} />
    </Box>
  );
}
