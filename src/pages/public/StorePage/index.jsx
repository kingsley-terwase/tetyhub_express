// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useState } from "react";
import { Box } from "@mui/material";

import { OFFERINGS } from "./data";

import MessageModal from "./MessageModal";
import Message from "./Message";
import Banner from "./Banner";

export default function StorePage() {
  const { bg, fg, border, main } = useColor();
  const [tab, setTab] = useState("all");
  const [following, setFollowing] = useState(false);
  const [messageOpen, setMessageOpen] = useState(false);

  const filtered = OFFERINGS.filter((o) => tab === "all" || o.type === tab);

  return (
    <Box sx={{ backgroundColor: bg.primary }}>
      {/* banner */}
      <Banner />

      <Message bg={bg} border={border} fg={fg} filtered={filtered} following={following} main={main} setFollowing={setFollowing} setMessageOpen={setMessageOpen} setTab={setTab} tab={tab} />

      <MessageModal open={messageOpen} onClose={() => setMessageOpen(false)} />
    </Box>
  );
}
