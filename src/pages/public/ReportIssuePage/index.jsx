// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { Box } from "@mui/material";

import WhatWentWrong from "./WhatWentWrong";
import ReportAnIssue from "./ReportAnIssue";
import WeVeGot from "./WeVeGot";

export default function ReportIssuePage() {
  const { bg, fg, border, main } = useColor();
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state || {};
  const orderId = state.orderId || "TH-482913";
  const providerName = state.providerName || "SparkleCo";

  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const ticketId = `TK-${Math.floor(100000 + Math.random() * 900000)}`;

  const canSubmit = category && description.trim().length > 8;

  const handleSubmit = () => {
    if (!canSubmit) return;
    // Wire this up to your real support-ticket API.
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <WeVeGot bg={bg} border={border} fg={fg} main={main} navigate={navigate} orderId={orderId} ticketId={ticketId} />
    );
  }

  return (
    <Box sx={{ backgroundColor: bg.primary }}>
      <ReportAnIssue fg={fg} orderId={orderId} providerName={providerName} />

      <WhatWentWrong border={border} canSubmit={canSubmit} category={category} description={description} email={email} fg={fg} handleSubmit={handleSubmit} main={main} setCategory={setCategory} setDescription={setDescription} setEmail={setEmail} />
    </Box>
  );
}
